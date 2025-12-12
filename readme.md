Steps to reproduce the issue:

- `npm install`
- `npm run build`

You will see the following when running the build command:

```
[ ERROR ]  TypeScript: src/components/my-component/my-component.e2e.playwright.ts:25:42
           Property 'toHaveFirstReceivedEventDetail' does not exist on type 'MakeMatchers<void, EventSpy, {}>'. Did you
           mean 'toHaveReceivedEventDetail'?

     L25:              await expect(submitEventSpy).toHaveFirstReceivedEventDetail(1);
     L26:              await expect(submitEventSpy).toHaveNthReceivedEventDetail(0, { });

[ ERROR ]  TypeScript: src/components/my-component/my-component.e2e.playwright.ts:26:42
           Property 'toHaveNthReceivedEventDetail' does not exist on type 'MakeMatchers<void, EventSpy, {}>'. Did you
           mean 'toHaveReceivedEventDetail'?

     L25:      await expect(submitEventSpy).toHaveFirstReceivedEventDetail(1);
     L26:      await expect(submitEventSpy).toHaveNthReceivedEventDetail(0, { });
     L27:  });
```

Two typescript errors are thrown indicating that the methods `toHaveFirstReceivedEventDetail` and `toHaveNthReceivedEventDetail` do not exist on the `MakeMatchers` type.