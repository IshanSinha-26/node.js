function userForm(req, resp) {
    resp.write(`<form action="/submit" method="post">
        <input type="text" placeholder="username" name="username">
        <input type="text" placeholder="email" name="email">
        <button>submit</button>
    </form>`);
}
module.exports = userForm;