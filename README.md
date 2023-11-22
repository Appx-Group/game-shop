# Game Shop

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Commit rules

-   [Docs](https://docs.rs.school/#/en/git-convention)

## Naming Convention

```javascript
// Pages
export default function HomePage() {
    return <></>;
}

// Components
export function HomePage() {
    return <></>;
}

// Props type
interface HomePageProps {
    children: ReactNode;
}

export function HomePage({ children }: HomePageProps) {
    return <></>;
}

// Types name
interface IButton {
    variant: "primary" | "secondary";
}

type TButton = {
    variant: "primary" | "secondary",
};
```

## Folder struction

```
Button
│   index.tsx
│   styles.scss
│   types.ts

```

## Styles rules

```css
// Only (padding | margin) left and right
padding-inline: 16px;
margin-inline: 16px;

// Only (padding | margin) top and bottom
padding-block: 16px;
margin-block: 16px;

// Mixins list
@include flex($alignItem: center, $justifyContent: center);

@include adaptive-value($property, $startSize, $minSize);

@include media($width);
```
