import logo from "@/assets/logo_login.png"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { AtSign, Eye, EyeOff, LockKeyhole, MailCheck } from "lucide-react"
import { useState } from "react"
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"


const forgotPasswordSchema = z.object({
    email: z.string().email("Invalid email address"),
});

const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
});

const otpSchema = z.object({
    otp: z.string().length(6, "OTP must be 6 digits"),
});

type forgotPasswordData = z.infer<typeof forgotPasswordSchema>;
type loginData = z.infer<typeof loginSchema>;
type otpData = z.infer<typeof otpSchema>;

const Login = () => {
    const [showPass, setShowPass] = useState(false);
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [isOTPSent, setIsOTPSent] = useState(false);
    const [otpMail, setOtpMail] = useState<string>("");

    const {
        register: loginRegister,
        handleSubmit: loginHandleSubmit,
        formState: { errors: loginErrors },
    } = useForm<loginData>({
        resolver: zodResolver(loginSchema),
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<forgotPasswordData>({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const {
        handleSubmit: otpHandleSubmit,
        formState: { errors: otpErrors },
        control
    } = useForm<otpData>({
        resolver: zodResolver(otpSchema),
    });



    const handleLogin = (data: loginData) => {
        // Handle login logic here
        console.log(data, "Login Clicked");
    }

    const handleforgetPass = (data: forgotPasswordData) => {
        // Handle forget password logic here
        setOtpMail(data.email);
        setIsOTPSent(true);
        console.log(data, "Forgot Password Clicked");
    }
    const handleOTP = (data: otpData) => {
        // Handle OTP verification logic here
        console.log(data, "OTP Verified");
    }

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
                        {/* Login form */}
                        {!isForgotPassword &&
                            <div className="max-w-md mx-auto space-y-4 bg-white/20 backdrop-blur-lg p-6 rounded-[30px] shadow-[0_1px_17px_0_rgba(0,0,0,0.1)]">
                                <h2 className=" text-2xl font-semibold tracking-tight text-[var(--header-text)] ">
                                    BKMEA ESG Unified Data Platform
                                </h2>
                                <p className="p-text">Let's get started with BKMEA</p>
                                <form className="space-y-6" onSubmit={loginHandleSubmit(handleLogin)}>
                                    <div className="flex gap-4 flex-col">
                                        <div>
                                            <InputGroup className={`login-input ${loginErrors.email ? "!border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}>

                                                <InputGroupInput type="email" {...loginRegister("email")} placeholder="Email*" />
                                                <InputGroupAddon className="!p-0 w-[42px] h-[42px] border border-[#475467]/20 rounded-full bg-white flex items-center justify-center" align="inline-start">
                                                    <AtSign width={20} height={20} />
                                                </InputGroupAddon>
                                            </InputGroup>
                                            {loginErrors.email && <p className="text-red-500 text-sm mt-1">{loginErrors.email.message}</p>}
                                        </div>
                                        <div>
                                            <InputGroup className={`login-input ${loginErrors.password ? "!border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}>

                                                <InputGroupInput type={showPass ? "text" : "password"} {...loginRegister("password")} placeholder="Password*" />
                                                <InputGroupAddon className="!p-0 w-[42px] h-[42px] border border-[#475467]/20 rounded-full bg-white flex items-center justify-center" align="inline-start">
                                                    <LockKeyhole width={20} height={20} />
                                                </InputGroupAddon>
                                                <InputGroupAddon align="inline-end">
                                                    <button className="!p-0 w-[42px] h-[42px] rounded-ful flex items-center justify-center"
                                                        onClick={() => setShowPass(!showPass)}
                                                    >
                                                        {showPass ? <EyeOff width={20} height={20} /> : <Eye width={20} height={20} />}
                                                    </button>
                                                </InputGroupAddon>
                                            </InputGroup>
                                            {loginErrors.password && <p className="text-red-500 text-sm mt-1">{loginErrors.password.message}</p>}

                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2">
                                            <Checkbox id="terms" />
                                            <Label className="p-text font-normal" htmlFor="terms">Remember me</Label>
                                        </div>
                                        <div>
                                            <button className="p-text hover:underline hover:text-[--header-text] transition-all duration-200 ease-out"
                                                onClick={() => {
                                                    setIsForgotPassword(true);
                                                    setIsOTPSent(false);
                                                    setOtpMail("");
                                                }}
                                            >
                                                Forgot Password?
                                            </button>
                                        </div>
                                    </div>
                                    <Button className="w-full h-[50px] font-normal rounded-full bg-[linear-gradient(225deg,#7CC8FF_-0.31%,#005EC9_99.69%)] text-white hover:bg-[linear-gradient(225deg,#7CC8FF_-20.31%,#005EC9_110.69%)] transition-all duration-300 ease-out
  hover:scale-[1.01] hover:shadow-lg" type="submit">
                                        Log In
                                    </Button>
                                </form>
                            </div>
                        }
                        {/* Forget Password */}
                        {isForgotPassword &&
                            <div className="max-w-md mx-auto space-y-4 bg-white/20 backdrop-blur-lg p-6 rounded-[30px] shadow-[0_1px_17px_0_rgba(0,0,0,0.1)]">
                                <h2 className=" text-2xl font-semibold tracking-tight text-[var(--header-text)] ">
                                    Forgot Password
                                </h2>
                                <p className="p-text">Let's get started with BKMEA</p>
                                {!isOTPSent &&
                                    <form className="flex gap-4 flex-col" onSubmit={handleSubmit(handleforgetPass)}>
                                        <div >
                                            <InputGroup className={`login-input ${errors.email ? "!border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}>

                                                <InputGroupInput type="email" {...register("email")} placeholder="Email*" />
                                                <InputGroupAddon className="!p-0 w-[42px] h-[42px] border border-[#475467]/20 rounded-full bg-white flex items-center justify-center" align="inline-start">
                                                    <AtSign width={20} height={20} />
                                                </InputGroupAddon>
                                            </InputGroup>
                                            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                                        </div>
                                        <Button
                                            className="w-full h-[50px] font-normal rounded-full bg-[linear-gradient(225deg,#7CC8FF_-0.31%,#005EC9_99.69%)]
                                 text-white hover:bg-[linear-gradient(225deg,#7CC8FF_-20.31%,#005EC9_110.69%)] transition-all duration-300 ease-out hover:scale-[1.01] hover:shadow-lg"
                                            type="submit">
                                            Forgot Password
                                        </Button>
                                    </form>
                                }
                                {isOTPSent &&
                                    <form className="flex gap-4 flex-col" onSubmit={otpHandleSubmit(handleOTP)}>
                                        <div className="flex justify-center gap-4 flex-col">
                                            <div className="p-2 px-3 rounded-lg bg-green-500/20 flex items-center gap-3 border-green-500/40 text-green-900">
                                                <MailCheck width={24} height={24} />
                                                <div>
                                                    <h2 className="text-sm font-semibold">OTP Sent Successfully to your email</h2>
                                                    <p className="text-sm">
                                                        "{otpMail}"
                                                    </p>
                                                </div>
                                            </div>
                                            <Controller
                                                name="otp"
                                                control={control}
                                                render={({ field }) => (
                                                    <InputOTP
                                                        maxLength={6}
                                                        value={field.value || ""}
                                                        onChange={field.onChange}
                                                    >
                                                        <InputOTPGroup>
                                                            <InputOTPSlot
                                                                index={0}
                                                                className={`h-20 w-14 text-xl bg-white/35 transition
            ${otpErrors.otp ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border border-[#475467]/20 focus:border-[var(--header-text)] focus:ring-[var(--header-text)]"}
          `}
                                                            />
                                                            <InputOTPSlot index={1} className={`h-20 w-14 text-xl bg-white/35 transition ${otpErrors.otp ? "border-red-500" : "border-x-0 border-[#475467]/20"}`} />
                                                            <InputOTPSlot index={2} className={`h-20 w-14 text-xl bg-white/35 transition ${otpErrors.otp ? "border-red-500" : "border border-[#475467]/20"}`} />
                                                        </InputOTPGroup>

                                                        <InputOTPSeparator />

                                                        <InputOTPGroup>
                                                            <InputOTPSlot index={3} className={`h-20 w-14 text-xl bg-white/35 transition ${otpErrors.otp ? "border-red-500" : "border border-[#475467]/20"}`} />
                                                            <InputOTPSlot index={4} className={`h-20 w-14 text-xl bg-white/35 transition ${otpErrors.otp ? "border-red-500" : "border-x-0 border-[#475467]/20"}`} />
                                                            <InputOTPSlot index={5} className={`h-20 w-14 text-xl bg-white/35 transition ${otpErrors.otp ? "border-red-500" : "border border-[#475467]/20"}`} />
                                                        </InputOTPGroup>
                                                    </InputOTP>
                                                )}
                                            />


                                        </div>
                                        <Button
                                            className="w-full h-[50px] font-normal rounded-full bg-[linear-gradient(225deg,#7CC8FF_-0.31%,#005EC9_99.69%)]
                                 text-white hover:bg-[linear-gradient(225deg,#7CC8FF_-20.31%,#005EC9_110.69%)] transition-all duration-300 ease-out hover:scale-[1.01] hover:shadow-lg"
                                            type="submit">
                                            Verify OTP
                                        </Button>
                                    </form>
                                }

                                <div className="text-center">
                                    <p className="p-text">If you remember your password?</p>
                                    <button className="p-text font-semibold hover:underline hover:text-[--header-text] transition-all duration-200 ease-out !text-[--header-text]"
                                        onClick={() => setIsForgotPassword(false)}
                                    >
                                        Log In
                                    </button>
                                </div>
                            </div>}
                    </div>
                </div>
            </div>
        </div >
    )
}

export default Login