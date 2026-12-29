const reply = {
    success: true,
    message: "user create successfully",
    data: {id:2, name: "Rahim"},
    error: undefined,
}

console.log("object", reply)
console.log("JSON", JSON.stringify(reply))
