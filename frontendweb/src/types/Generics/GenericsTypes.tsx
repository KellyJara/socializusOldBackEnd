export interface StateSwitch {
    [key: string]: boolean
};

export interface SwitchType {
    [key: string]: () => void
}

export interface UseStateBooleanType {
    getter: StateSwitch
    Setter: SwitchType
}

export interface UseStateType <T>{
    getter: T
    Setter: () => void
}