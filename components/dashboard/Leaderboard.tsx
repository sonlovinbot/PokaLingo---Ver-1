import React from 'react';
import { LeaderboardEntry } from '../../types';

interface LeaderboardProps {
    data: LeaderboardEntry[];
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ data }) => {
    return (
        <div className="flex flex-col items-center w-full max-w-2xl mx-auto p-4 pb-24">
             <div className="bg-brand-yellow/10 p-6 rounded-2xl border-2 border-brand-yellow mb-8 text-center w-full">
                 <h2 className="text-2xl font-extrabold text-brand-yellowDark mb-2">Emerald League</h2>
                 <p className="text-brand-yellowDark font-bold">Top 10 advance to the next league!</p>
             </div>

             <div className="w-full flex flex-col gap-2">
                 {data.sort((a, b) => b.xp - a.xp).map((user, index) => (
                     <div 
                        key={user.id} 
                        className={`flex items-center p-4 rounded-2xl border-2 transition-transform hover:scale-[1.02] ${
                            user.isCurrentUser 
                            ? 'border-brand-green bg-brand-green/5' 
                            : 'border-gray-200 bg-white'
                        }`}
                     >
                         <div className="w-8 font-bold text-gray-500 text-lg text-center mr-4">
                             {index + 1}
                         </div>
                         <img 
                            src={user.avatar} 
                            alt={user.name} 
                            className="w-12 h-12 rounded-full border-2 border-gray-200 mr-4 bg-gray-100"
                        />
                         <div className="flex-1">
                             <div className={`font-bold ${user.isCurrentUser ? 'text-brand-green' : 'text-gray-700'}`}>
                                 {user.name} {user.isCurrentUser && '(You)'}
                             </div>
                             <div className="text-xs font-bold text-gray-400 uppercase">
                                 {user.xp} XP
                             </div>
                         </div>
                         {index < 3 && (
                             <span className="material-symbols-rounded text-brand-yellow text-2xl">emoji_events</span>
                         )}
                     </div>
                 ))}
             </div>
        </div>
    );
};