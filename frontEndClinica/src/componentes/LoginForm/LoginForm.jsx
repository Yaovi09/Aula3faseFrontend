const LoginForm =()=>{
    return(
        <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-x1 shadow-lg">
            <h2 className="text-2xl font-bold  text-center mb-6">Login</h2>
            <form className="space-y-4">
                <label html="email" className="block text-sm font-mediu mb-1"> Email: </label>
                <input
                type="email"
                id="email"
                value=" "
                requised
                className="w-full p-2 border rounded-lg focus: outline-none focus:ring-2 focus: ring-3"/>
            </form>
        </div>
    )
}
export default LoginForm;