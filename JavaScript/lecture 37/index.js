function outter() {
    const a = 1;
    function inner() {
        console.log(a);
    }
    return inner;
}
const response = outter();
response();