function CD()
{
    let price = Number(document.getElementById("price").value);
    let discount = Number(document.getElementById("discount").value);

    if(price <= 0)
    {
        alert("Enter valid price");
        return;
    }

    if(discount < 0 || discount > 100)
    {
        alert("Enter valid discount");
        return;
    }

    let AD = (price * discount) / 100;
    let FP = price - AD;

    document.getElementById("result").innerText =
    "Discount Amount: " + AD +
    "\nFinal Price: " + FP;
}