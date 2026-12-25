interface Props {
    value: string | null | undefined;
    max: number;
    textarea: HTMLTextAreaElement | null | undefined;
}
declare const TextareaCounter: import("svelte").Component<Props, {}, "">;
type TextareaCounter = ReturnType<typeof TextareaCounter>;
export default TextareaCounter;
