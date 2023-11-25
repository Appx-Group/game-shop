import { ComponentProps } from "react";

export const Icon = {
    arrowLeft: (props: ComponentProps<"svg">) => {
        return (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                {...props}
            >
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M15.8106 20.4983C16.0857 20.1887 16.0579 19.7146 15.7483 19.4394L7.8789 12L15.7483 4.56056C16.0579 4.28537 16.0857 3.81132 15.8106 3.50173C15.5354 3.19214 15.0613 3.16426 14.7517 3.43945L6.25173 11.4394C6.09161 11.5818 6 11.7858 6 12C6 12.2142 6.09161 12.4182 6.25173 12.5605L14.7517 20.5605C15.0613 20.8357 15.5354 20.8079 15.8106 20.4983Z"
                    fill="black"
                />
            </svg>
        );
    },
    arrowRight: (props: ComponentProps<"svg">) => {
        return (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                {...props}
            >
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8.18945 20.4983C7.91426 20.1887 7.94215 19.7146 8.25174 19.4394L16.1211 12L8.25173 4.56056C7.94215 4.28537 7.91426 3.81132 8.18945 3.50173C8.46464 3.19214 8.93869 3.16426 9.24828 3.43945L17.7483 11.4394C17.9084 11.5818 18 11.7858 18 12C18 12.2142 17.9084 12.4182 17.7483 12.5605L9.24828 20.5605C8.93869 20.8357 8.46464 20.8079 8.18945 20.4983Z"
                    fill="black"
                />
            </svg>
        );
    },
};
