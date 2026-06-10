import { Hono } from "hono";
import { accessAuth } from "./middleware/auth";

const app = new Hono();

app.use(accessAuth);

export default app.get("/", (c) => {
    return c.json("Healthy!")
});