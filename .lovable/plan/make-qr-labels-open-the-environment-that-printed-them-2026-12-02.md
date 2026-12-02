# Make QR labels open the environment that printed them

## Cause (confirmed in code)
`src/lib/asset-labels.ts` hard-codes every QR label to `https://qrmyassets.siplproducts.com/a/<token>`. That site uses the Lovable Cloud database. Labels printed in Quality or Production carry tokens that exist only in their own server database, so scanning them opens the Lovable site and shows "Asset label not recognized". Labels printed from Lovable work, which matches the screenshots.

## Fix
1. Work out the label address per environment:
   - Use a build setting `VITE_PUBLIC_ASSET_ORIGIN` when it is set (for example `http://10.10.4.165:8085` for Quality and the Production public address).
   - If it is not set, use the address of the browser that prints, unless that address is a Lovable preview or development host. Those keep using `https://qrmyassets.siplproducts.com`, so preview-made labels still work without an editor sign-in.
2. Leave tokens, asset IDs, the `/a/$token` page and the print layout unchanged.
3. Add tests for the three cases: configured address, self-hosted browser address, and preview host falling back to the default address.
4. Update the AGENTS.md rule about the label origin.

## Deployment notes
- Rebuild Quality and Production with their own `VITE_PUBLIC_ASSET_ORIGIN`. Each address must be reachable from the phones that scan the labels. `10.10.4.165` only works on the office network or Wi-Fi.
- Stickers already printed from Quality or Production point at the wrong site. They have to be printed again after the deploy. Their tokens stay the same, so only the sticker changes.

## Also covers
The QR code shown in the QR labels window in Quality (`10.10.4.165:8085`) has the same cause. The on-screen QR, PNG, PDF and printed label all come from one shared label address. Fixing that address fixes all of them together.

## Also: remove the Company code column
- Remove the "Company code" heading and its cell from the Asset master table (`AssetTable` in `src/components/asset360/workspace.tsx`).
- Search, exports, the asset form and the asset data itself stay as they are.
