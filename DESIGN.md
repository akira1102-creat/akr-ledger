# 錢有數 — Liquid Glass
Design reference: [awesome-design-md / Apple](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/apple/DESIGN.md), adapted for an everyday expense tracker rather than a marketing site.

- Make the numbers the focus. The monthly balance is the strongest type on the home screen; income, expenses and category breakdown are supporting information. Use tabular numerals.
- Light canvas: neutral pearl and off-white with subtle blue/lavender light behind optical surfaces. Dark canvas: charcoal with a quiet blue reflection. Both must remain readable.
- Sky accent follows Apple's action-blue family; coral-pink remains selectable. Semantic income and expense colors are separate from the chosen accent.
- Use system fonts (SF Pro where provided by the device), concise Traditional Chinese labels, restrained weights, 18–26px surface radii, and pill-shaped actions.
- Use OpenGlass UI optical materials on the monthly summary and floating dock. Keep ordinary scrolling cards light; avoid costly blur on every transaction. Reduce glow on primary buttons without removing edge highlights.
- The entry screen must keep amount, payment method, frequent categories, date and note visible together at normal text size on a 360×640 viewport. Allow scrolling for smaller screens, a keyboard or accessibility text scaling; do not hide essential inputs.
- Keep selected states, keyboard focus, contrast, safe-area handling, dark mode and reduced-motion support. Preserve account, transaction and sync data formats; do not require a new login or URL.
- Offer direct MOP / CNY / TWD currency choices in the amount card, with a separate compact selector for the less frequently used HKD / JPY. Keep the current currency visually distinct, including when editing existing entries.
