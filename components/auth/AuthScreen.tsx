import React, { useState } from 'react';
import { Button3D } from '../ui/Button3D';

interface AuthScreenProps {
  onLogin: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex flex-col h-screen w-full bg-white items-center justify-center p-6">
        <div className="w-full max-w-md flex flex-col gap-8">
            <div className="flex flex-col items-center text-center">
                 <span className="material-symbols-rounded text-8xl text-brand-green mb-4">eco</span>
                 <h1 className="text-4xl font-extrabold text-gray-700 mb-2">PokaLingo</h1>
                 <p className="text-gray-500 font-bold text-lg">Learn English for Free.</p>
            </div>

            <div className="flex flex-col gap-4 w-full">
                {isLogin ? (
                    <>
                        <input 
                            type="email" 
                            placeholder="Email or Username" 
                            className="w-full bg-gray-100 border-2 border-gray-200 rounded-2xl p-4 outline-none focus:border-brand-blue focus:bg-white transition-colors font-bold text-gray-700"
                        />
                        <input 
                            type="password" 
                            placeholder="Password" 
                            className="w-full bg-gray-100 border-2 border-gray-200 rounded-2xl p-4 outline-none focus:border-brand-blue focus:bg-white transition-colors font-bold text-gray-700"
                        />
                        <Button3D variant="green" fullWidth onClick={onLogin}>LOG IN</Button3D>
                        
                        <div className="flex items-center justify-between mt-4">
                            <div className="h-0.5 bg-gray-200 w-full"></div>
                            <span className="px-4 text-gray-400 font-bold text-sm uppercase">or</span>
                            <div className="h-0.5 bg-gray-200 w-full"></div>
                        </div>

                        <div className="flex gap-4 justify-center mt-2">
                             <button className="p-4 border-2 border-gray-200 rounded-2xl hover:bg-gray-50">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" className="w-6 h-6" alt="Google" />
                             </button>
                             <button className="p-4 border-2 border-gray-200 rounded-2xl hover:bg-gray-50">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" className="w-6 h-6" alt="Facebook" />
                             </button>
                        </div>

                        <p className="text-center font-bold text-gray-500 mt-4">
                            Don't have an account? <button onClick={() => setIsLogin(false)} className="text-brand-blue uppercase hover:opacity-80">Sign up</button>
                        </p>
                    </>
                ) : (
                    <>
                         <input 
                            type="text" 
                            placeholder="Age" 
                            className="w-full bg-gray-100 border-2 border-gray-200 rounded-2xl p-4 outline-none focus:border-brand-blue focus:bg-white transition-colors font-bold text-gray-700"
                        />
                        <input 
                            type="text" 
                            placeholder="Name (Optional)" 
                            className="w-full bg-gray-100 border-2 border-gray-200 rounded-2xl p-4 outline-none focus:border-brand-blue focus:bg-white transition-colors font-bold text-gray-700"
                        />
                         <input 
                            type="email" 
                            placeholder="Email" 
                            className="w-full bg-gray-100 border-2 border-gray-200 rounded-2xl p-4 outline-none focus:border-brand-blue focus:bg-white transition-colors font-bold text-gray-700"
                        />
                        <input 
                            type="password" 
                            placeholder="Password" 
                            className="w-full bg-gray-100 border-2 border-gray-200 rounded-2xl p-4 outline-none focus:border-brand-blue focus:bg-white transition-colors font-bold text-gray-700"
                        />
                        <Button3D variant="blue" fullWidth onClick={onLogin}>CREATE ACCOUNT</Button3D>

                         <p className="text-center font-bold text-gray-500 mt-4">
                            Have an account? <button onClick={() => setIsLogin(true)} className="text-brand-blue uppercase hover:opacity-80">Log in</button>
                        </p>
                    </>
                )}
            </div>
        </div>
    </div>
  );
};