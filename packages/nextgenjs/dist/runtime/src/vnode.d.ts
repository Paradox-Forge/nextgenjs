export type Child = VNode | string | number | boolean | null | undefined | Child[] | (() => Child);
export type Renderable = Exclude<Child, undefined>;
export interface VNode<P = Record<string, unknown>> {
    type: string | Component<P> | symbol;
    props: P & {
        children?: Child[];
    };
}
export type Component<P = Record<string, unknown>> = (props: P) => Renderable;
export declare const Fragment: unique symbol;
//# sourceMappingURL=vnode.d.ts.map