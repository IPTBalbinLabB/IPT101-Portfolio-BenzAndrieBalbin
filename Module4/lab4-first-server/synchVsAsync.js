console.log("1. [Sync] Taking Customer A order... ")
console.log("2. [Sync] Preparing Customer A Coffee...")
setTimeout(() => {
    console.log("4. [Async Callback] Customer A Coffee is ready after 2 seconds! ");

}, 5000);

console.log("3. [Sync] Taking Customer B order right away! ");
// output order: line 1 -> line 2 -> line 3 (immedietly) -> line 4 (after 2 seconds)