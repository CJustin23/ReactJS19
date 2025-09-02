import React, { useReducer, useState } from 'react'
type State = {
    loading: boolean;
    success: boolean;
    error: boolean;
};

export default function EX8() {
    const initialState: State = {
        loading: false,
        success: false,
        error: false,
    };

    const [name, setNameValue] = useState("");
    const [password, setPassWordValue] = useState("");

    const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
        setNameValue(e.target.value);
    }

    const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassWordValue(e.target.value);
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        dispatch({ type: "Start" });

        setTimeout(() => {
            if (name === "bangtrongtu" && password === "12345678") {
                dispatch({ type: "Success" });
            } else {
                dispatch({ type: "Error" });
            }
        }, 1000);
    }

    const activeReducer = (state: any, action: any) => {
        switch (action.type) {
            case "Start":
                return { loading: true, success: false, error: false };
            case "Error":
                return { loading: false, success: false, error: true };
            case "Success":
                return { loading: false, success: true, error: false };
            default:
                return state;
        }
    }

    const [state, dispatch] = useReducer(activeReducer, initialState);

    return (
        <div>
            <h3>Đăng nhập</h3>
            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="">Tên người dùng</label><br />
                <input type="text" placeholder='Nhập tên...' onChange={handleChangeName} /><br />

                <label htmlFor="">Mật khẩu</label><br />
                <input type="text" placeholder='Nhập mật khẩu...' onChange={handleChangePassword} /><br />

                <button>Đăng nhập</button>
                <p style={{ color: "blue" }}>{state.loading ? "Đang đăng nhập..." : null}</p>
                <p style={{ color: "green" }}>{state.success ? "Đăng nhập thành công!" : null}</p>
                <p style={{ color: "red" }}>{state.error ? "Đăng nhập thất bại!" : null}</p>

            </form>
        </div>
    )
}