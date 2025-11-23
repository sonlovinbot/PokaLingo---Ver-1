
import React, { useRef, useState } from 'react';
import { UserState } from '../../types';
import { Button3D } from '../ui/Button3D';

interface ProfileProps {
    user: UserState;
    onExport: () => void;
    onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onUpdateProfile: (updated: Partial<UserState>) => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, onExport, onImport, onUpdateProfile }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isEditing, setIsEditing] = useState(false);
    
    // Local state for editing
    const [editName, setEditName] = useState(user.name);
    const [editUsername, setEditUsername] = useState(user.username);
    const [editAvatar, setEditAvatar] = useState(user.avatarUrl || '');

    const handleSave = () => {
        onUpdateProfile({
            name: editName,
            username: editUsername,
            avatarUrl: editAvatar
        });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditName(user.name);
        setEditUsername(user.username);
        setEditAvatar(user.avatarUrl || '');
        setIsEditing(false);
    };

    return (
        <div className="flex flex-col w-full max-w-2xl mx-auto p-4 pb-24">
            <div className="flex flex-col items-center border-b-2 border-gray-200 pb-8 mb-8">
                <div className="w-32 h-32 rounded-full bg-gray-100 border-4 border-dashed border-gray-300 flex items-center justify-center mb-4 overflow-hidden relative group">
                     <img 
                        src={isEditing && editAvatar ? editAvatar : (user.avatarUrl || `https://api.dicebear.com/9.x/avataaars/svg?seed=${user.username}`)} 
                        alt="Avatar" 
                        className="w-full h-full object-cover"
                    />
                </div>
                
                {isEditing ? (
                    <div className="w-full max-w-sm flex flex-col gap-3 animate-slide-up">
                        <div>
                            <label className="text-gray-500 font-bold text-xs uppercase ml-2">Name</label>
                            <input 
                                type="text" 
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className="w-full bg-gray-100 border-2 border-gray-200 rounded-2xl p-3 font-bold text-gray-700 outline-none focus:border-brand-blue"
                            />
                        </div>
                         <div>
                            <label className="text-gray-500 font-bold text-xs uppercase ml-2">Username</label>
                            <input 
                                type="text" 
                                value={editUsername}
                                onChange={(e) => setEditUsername(e.target.value)}
                                className="w-full bg-gray-100 border-2 border-gray-200 rounded-2xl p-3 font-bold text-gray-700 outline-none focus:border-brand-blue"
                            />
                        </div>
                         <div>
                            <label className="text-gray-500 font-bold text-xs uppercase ml-2">Avatar URL</label>
                            <input 
                                type="text" 
                                value={editAvatar}
                                onChange={(e) => setEditAvatar(e.target.value)}
                                placeholder="https://..."
                                className="w-full bg-gray-100 border-2 border-gray-200 rounded-2xl p-3 font-bold text-gray-700 outline-none focus:border-brand-blue"
                            />
                        </div>
                        <div className="flex gap-2 mt-2">
                            <Button3D variant="gray" fullWidth onClick={handleCancel}>CANCEL</Button3D>
                            <Button3D variant="blue" fullWidth onClick={handleSave}>SAVE</Button3D>
                        </div>
                    </div>
                ) : (
                    <>
                        <h1 className="text-3xl font-extrabold text-gray-800">{user.name}</h1>
                        <p className="text-gray-500 font-bold text-lg mb-4">@{user.username}</p>
                        <p className="text-gray-400 text-sm">Joined August 2024</p>
                    </>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="border-2 border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                    <span className="material-symbols-rounded text-3xl text-brand-orange">local_fire_department</span>
                    <div>
                        <div className="font-extrabold text-gray-800 text-xl">{user.streak}</div>
                        <div className="text-gray-400 font-bold text-xs uppercase">Day Streak</div>
                    </div>
                </div>
                <div className="border-2 border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                    <span className="material-symbols-rounded text-3xl text-brand-yellow">bolt</span>
                    <div>
                        <div className="font-extrabold text-gray-800 text-xl">{user.xp}</div>
                        <div className="text-gray-400 font-bold text-xs uppercase">Total XP</div>
                    </div>
                </div>
                 <div className="border-2 border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                    <span className="material-symbols-rounded text-3xl text-brand-green">workspace_premium</span>
                    <div>
                        <div className="font-extrabold text-gray-800 text-xl">Emerald</div>
                        <div className="text-gray-400 font-bold text-xs uppercase">Current League</div>
                    </div>
                </div>
                 <div className="border-2 border-gray-200 rounded-2xl p-4 flex items-center gap-3">
                    <span className="material-symbols-rounded text-3xl text-brand-blue">military_tech</span>
                    <div>
                        <div className="font-extrabold text-gray-800 text-xl">3</div>
                        <div className="text-gray-400 font-bold text-xs uppercase">Top 3 Finishes</div>
                    </div>
                </div>
            </div>

            <h3 className="text-xl font-bold text-gray-700 mb-4">Data Management</h3>
            <div className="flex flex-col gap-2 mb-8">
                 <Button3D variant="blue" fullWidth onClick={onExport}>
                    <span className="material-symbols-rounded mr-2">download</span>
                    EXPORT ALL DATA
                 </Button3D>
                 <Button3D variant="green" fullWidth onClick={() => fileInputRef.current?.click()}>
                    <span className="material-symbols-rounded mr-2">upload</span>
                    IMPORT DATA
                 </Button3D>
                 <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={onImport}
                    className="hidden"
                    accept="application/json"
                 />
            </div>

            <h3 className="text-xl font-bold text-gray-700 mb-4">Settings</h3>
            <div className="flex flex-col gap-2">
                 {!isEditing && (
                    <Button3D variant="outline" fullWidth onClick={() => setIsEditing(true)}>EDIT PROFILE</Button3D>
                 )}
                 <Button3D variant="outline" fullWidth>NOTIFICATIONS</Button3D>
                 <Button3D variant="red" fullWidth>LOG OUT</Button3D>
            </div>
        </div>
    );
};
