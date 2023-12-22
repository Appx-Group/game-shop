import MenuLink from "../MenuLink";
import { menuData } from "@/data/menuData";

import "./styles.scss";

interface MenuProps {
    closeMenu: () => void;
}
export default function Menu({ closeMenu }: MenuProps) {
    return (
        <nav className="menu">
            <ul className="menu__wrap">
                {menuData.map(({ href, name }, i) => (
                    <li className="menu__item" key={i} onClick={closeMenu}>
                        <MenuLink href={href} name={name} />
                    </li>
                ))}
            </ul>
        </nav>
    );
}
