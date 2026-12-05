import { greet } from "../index";

if (greet("world") !== "hello, world") {
  throw new Error("expected greeting");
}
