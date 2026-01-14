import {
    useRouteError,
    isRouteErrorResponse,
    NavLink,
} from "react-router-dom";

export default function ErrorPage() {
    const error = useRouteError();

    let message = "Unexpected error";

    if (isRouteErrorResponse(error)) {
        message = `${error.status} ${error.statusText}`;
    } else if (error instanceof Error) {
        message = error.message;
    }

    return (
        <div className="min-h-screen flex items-center justify-center flex-col p-6 text-center">
            <h1 className="text-3xl font-bold text-red-600">Oops!</h1>
            <p className="mt-2 text-gray-600">{message}</p>

            <NavLink
                to="/"
                className="mt-6 px-6 py-2 rounded bg-black text-white"
            >
                Go Home
            </NavLink>
        </div>
    );
}
