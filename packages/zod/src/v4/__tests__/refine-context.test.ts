import { z } from "zod";

test("refine callback receives context object", () => {
  let receivedContext: any = null;

  z.string()
    .refine((value, ctx) => {
      receivedContext = ctx;
      return true;
    })
    .parse("hello");

  expect(receivedContext).toBeDefined();
});
