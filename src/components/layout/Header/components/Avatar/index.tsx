import { Icon } from "@/components/ui";

import "./styles.scss";

export default function Avatar() {
    return (
        <div className="avatar">
            <button className="avatar__btn">
                <Icon.avatar />
            </button>
        </div>
    );
}
