import application from "./app.js";
const { app, port } = application;
let server;
const bootstrap = async () => {
    server = app.listen(port, () => {
        console.log(`Example app listening on port ${port}`);
    });
};
bootstrap();
//# sourceMappingURL=server.js.map