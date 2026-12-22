# Practical Lab: JavaScript Core Fundamentals (Labs 21–50)

30 standalone Node.js practice scripts covering variables, operators, type conversion, conditionals, loops, strings, arrays, functions, scope, and objects.

---

## 1. Lab Index

| Lab | File | Topic |
| :---: | :--- | :--- |
| 21 | [`lab-21-personal-info.js`](./lab-21-personal-info.js) | Variables & `typeof` data type inspection |
| 22 | [`lab-22-basic-calculator.js`](./lab-22-basic-calculator.js) | Arithmetic operators (`+`, `-`, `*`, `/`, `%`) & comparison |
| 23 | [`lab-23-type-conversion.js`](./lab-23-type-conversion.js) | Explicit `Number()` and `String()` type conversions |
| 24 | [`lab-24-shopping-bill.js`](./lab-24-shopping-bill.js) | Conditional 10% discount calculation |
| 25 | [`lab-25-student-result.js`](./lab-25-student-result.js) | Total, average & pass/fail evaluation |
| 26 | [`lab-26-number-checker.js`](./lab-26-number-checker.js) | Sign, parity (even/odd) & threshold checks |
| 27 | [`lab-27-largest-of-three.js`](./lab-27-largest-of-three.js) | Comparing three values including all-equal handling |
| 28 | [`lab-28-multiplication-table.js`](./lab-28-multiplication-table.js) | `for` loop multiplication table (1–10) |
| 29 | [`lab-29-number-sequences.js`](./lab-29-number-sequences.js) | Ranges, even filtering & cumulative sum (1–100) |
| 30 | [`lab-30-guess-the-number.js`](./lab-30-guess-the-number.js) | Higher/lower/exact comparison with `===` |
| 31 | [`lab-31-string-operations.js`](./lab-31-string-operations.js) | `.length`, case conversion, indexing & `.includes()` |
| 32 | [`lab-32-working-with-sentences.js`](./lab-32-working-with-sentences.js) | `.trim()`, `.includes()`, `.replace()` & `.toUpperCase()` |
| 33 | [`lab-33-favourite-things.js`](./lab-33-favourite-things.js) | Array indexing, mutation & `.push()` |
| 34 | [`lab-34-shopping-list.js`](./lab-34-shopping-list.js) | `.push()`, `.unshift()`, `.pop()`, `.shift()` & `.includes()` |
| 35 | [`lab-35-working-with-arrays.js`](./lab-35-working-with-arrays.js) | Non-mutating `.sort()` (asc/desc), `.indexOf()` & `.includes()` |
| 36 | [`lab-36-functions-basic-calc.js`](./lab-36-functions-basic-calc.js) | Modular arithmetic functions with return values |
| 37 | [`lab-37-functions-with-conditions.js`](./lab-37-functions-with-conditions.js) | `checkEligibility(age)` conditional return logic |
| 38 | [`lab-38-arrow-functions.js`](./lab-38-arrow-functions.js) | ES6 arrow functions (sum, even/odd, greeting) |
| 39 | [`lab-39-variable-scope.js`](./lab-39-variable-scope.js) | Global vs. local scope and `let` vs. `const` behavior |
| 40 | [`lab-40-student-object.js`](./lab-40-student-object.js) | Object property access, updates & dynamic property addition |
| 41 | [`lab-41-object-with-methods.js`](./lab-41-object-with-methods.js) | Bank account object with `deposit`, `withdraw` & `displayBalance` |
| 42 | [`lab-42-simple-login-checker.js`](./lab-42-simple-login-checker.js) | Strict credential validation with `===` and `&&` |
| 43 | [`lab-43-calculate-factorial.js`](./lab-43-calculate-factorial.js) | Iterative factorial calculation |
| 44 | [`lab-44-count-characters.js`](./lab-44-count-characters.js) | Loop-based character, letter & whitespace counting |
| 45 | [`lab-45-array-of-numbers.js`](./lab-45-array-of-numbers.js) | Iterating a 10-number array for sum, average & maximum |
| 46 | [`lab-46-array-of-names.js`](./lab-46-array-of-names.js) | Numbered student list output & total count |
| 47 | [`lab-47-find-min-max.js`](./lab-47-find-min-max.js) | Finding minimum and maximum without `.sort()` |
| 48 | [`lab-48-function-with-array.js`](./lab-48-function-with-array.js) | Reusable `calculateTotal(values)` array sum function |
| 49 | [`lab-49-product-inventory.js`](./lab-49-product-inventory.js) | Product object stock check & inventory update |
| 50 | [`lab-50-employee-management.js`](./lab-50-employee-management.js) | Array of employee objects: directory, total payroll & highest earner |

---

## 2. How to Run

Execute any individual lab with Node.js:
```bash
node lab-50-employee-management.js
```

Or run all 30 labs sequentially in PowerShell:
```powershell
Get-ChildItem lab-*.js | Sort-Object Name | ForEach-Object {
    Write-Host "`n=== $($_.Name) ===" -ForegroundColor Cyan
    node $_.FullName
}
```

---

## 3. Verification Proof

- ![Node.js Execution Output (Sample Labs 39–50)](./assets/screenshots/js-core-labs-output.png)