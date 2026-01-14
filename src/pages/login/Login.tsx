import logo from "@/assets/logo_login.png"
const Login = () => {
    return (
        <div>
            <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl w-full grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-8">
                    <div className="p-6">
                        <img
                            className="mx-auto max-w-[320px]"
                            src={logo}
                            alt="Workflow"
                        />
                    </div>
                    <div >
                        <div className="max-w-lg mx-auto space-y-10 bg-white/50 backdrop-blur-lg p-6 rounded-[30px] shadow-[0_1px_17px_0_rgba(0,0,0,0.1)]">
                            <h2 className=" text-2xl font-semibold tracking-tight text-[var(--header-text)] ">
                                BKMEA ESG Unified Data Platform
                            </h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login