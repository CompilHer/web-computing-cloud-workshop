import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

const REGION = process.env.AWS_REGION || "ap-south-1";
const BUCKET_NAME = process.env.S3_BUCKET_NAME;
const TOPIC_ARN = process.env.SNS_TOPIC_ARN;

const API_URL = "https://open.er-api.com/v6/latest/INR";
const TARGET_CURRENCIES = ["USD", "GBP", "SGD", "AED", "JPY"];

const s3Client = new S3Client({ region: REGION });
const snsClient = new SNSClient({ region: REGION });

export const handler = async () => {
    if (!BUCKET_NAME || !TOPIC_ARN) {
        throw new Error("Missing required environment variables: S3_BUCKET_NAME and SNS_TOPIC_ARN.");
    }

    // 1. EXTRACT: Fetch latest exchange rates with INR base
    console.log("Fetching latest exchange rates from Open Exchange Rate API...");
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error(`Failed to fetch exchange rates (HTTP ${response.status})`);
    }
    const data = await response.json();

    // 2. TRANSFORM: Convert foreign currencies into INR equivalents
    const result = TARGET_CURRENCIES.map((currency) => {
        const rateInInr = 1 / data.rates[currency];
        return {
            currency,
            rate: `INR ${rateInInr.toFixed(2)}`
        };
    });

    // Build date-partitioned S3 object key: YYYY/MM/DD/currency-rates-HHMMSS.json
    const now = new Date();
    const year = now.getUTCFullYear();
    const month = String(now.getUTCMonth() + 1).padStart(2, "0");
    const day = String(now.getUTCDate()).padStart(2, "0");
    const hours = String(now.getUTCHours()).padStart(2, "0");
    const minutes = String(now.getUTCMinutes()).padStart(2, "0");
    const seconds = String(now.getUTCSeconds()).padStart(2, "0");

    const fileName = `currency-rates-${hours}${minutes}${seconds}.json`;
    const s3Key = `${year}/${month}/${day}/${fileName}`;
    const payloadJson = JSON.stringify(result, null, 2);

    // 3. LOAD: Upload transformed JSON snapshot to Amazon S3
    await s3Client.send(
        new PutObjectCommand({
            Bucket: BUCKET_NAME,
            Key: s3Key,
            Body: payloadJson,
            ContentType: "application/json"
        })
    );
    console.log(`Uploaded transformed rates to s3://${BUCKET_NAME}/${s3Key}`);

    // 4. NOTIFY: Publish execution summary and rates via Amazon SNS
    const messageBody = [
        "Currency Rates ETL pipeline execution was successful.",
        `S3 Output: s3://${BUCKET_NAME}/${s3Key}`,
        "",
        "Current exchange rates (INR):",
        "",
        payloadJson
    ].join("\n");

    await snsClient.send(
        new PublishCommand({
            TopicArn: TOPIC_ARN,
            Subject: "Currency Rates ETL Pipeline Summary",
            Message: messageBody
        })
    );
    console.log("Published execution summary to Amazon SNS.");

    return {
        statusCode: 200,
        s3Key,
        rates: result
    };
};