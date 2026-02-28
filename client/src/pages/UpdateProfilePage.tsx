import { useState, useRef } from "react";
import { useAuthStore } from "../store/authStore";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { Camera, Loader2, User, Save } from "lucide-react";
import type { UpdateProfilePayload } from "../types/authTypes";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";

const UpdateProfilePage = () => {
    const navigate = useNavigate();
  const { user, updateProfile } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(user?.avatar || null);

  const { register, handleSubmit, formState: { isSubmitting } } = useForm<UpdateProfilePayload>({
    defaultValues: {
      name: user?.name,
      nickname: user?.nickname,
    }
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data: UpdateProfilePayload) => {
    try {
      const formData = new FormData();
      if (data.name) formData.append("name", data.name);
      if (data.nickname) formData.append("nickname", data.nickname);
      
      if (selectedFile) formData.append("avatar", selectedFile);

      await updateProfile(formData as unknown as UpdateProfilePayload);
      toast.success("Profile updated successfully!");
      navigate("/");
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      toast.error(error.response?.data?.message || "Failed to update profile");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Edit Profile</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex flex-col items-center">
            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <div className="h-24 w-24 rounded-full overflow-hidden border-2 border-indigo-100 bg-slate-100 shadow-sm">
                {previewUrl ? (
                  <img src={previewUrl} alt="Avatar" className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-slate-400">
                    <User size={40} />
                  </div>
                )}
              </div>
              <div className="absolute inset-0 bg-black/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="text-white" />
              </div>
            </div>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700">Full Name</label>
            <input {...register("name")} className="w-full mt-1 p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700">Nickname</label>
            <input {...register("nickname")} className="w-full mt-1 p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
          </div>

          <button 
            disabled={isSubmitting} 
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold hover:bg-indigo-700 flex items-center justify-center gap-2 disabled:opacity-50 transition-all active:scale-[0.98]"
          >
            {isSubmitting ? <Loader2 className="animate-spin" /> : <><Save size={18} /> Save Changes</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfilePage;