import React, { useState } from "react";
import useAuthUser from "../hooks/useAuthUser.js";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { completeOnboarding } from "../lib/api.js";
import { CameraIcon, LoaderIcon, ShipWheelIcon, ShuffleIcon } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { COMPANIES, TECH_STACKS } from "../constants/index.js";

const OnBoardingPage = () => {

	const { authUser } = useAuthUser()
	const queryClient = useQueryClient();

	const [formState, setFormState] = useState({ //mudhe user type chesi untadu ga like full name avi while the time of singup ave malla chupistham
		fullName: authUser?.fullName || "",
		bio: authUser?.bio || "",
		profilePic: authUser?.profilePic || "",
		targetCompanies: authUser?.targetCompanies || [], // multiple selection
		preferredTechStack: authUser?.preferredTechStack || [], // multiple selection
		currentCompany: authUser?.currentCompany || "", // for alumni
		roleAtCompany: authUser?.roleAtCompany || "", // for alumni
	});

	//custom kook rayochu as we did for signup or login but toast work avvatle
	const { mutate: onboardingMutation, isPending, error } = useMutation({
		mutationFn: completeOnboarding,
		onSuccess: () => {
			toast.success("Profile Onboarded successfully!")
			queryClient.invalidateQueries({ queryKey: ['authUser'] })
		},

		onError: (error) => {
			toast.error(error.response.data.message)
		}

	})

	const handleSubmit = (e) => {
		e.preventDefault();

		// Basic validation
		if (!formState.fullName.trim()) {
			toast.error("Full Name is required!");
			return;
		}

		if (!formState.bio.trim()) {
			toast.error("Bio is required!");
			return;
		}

		if (authUser.role === "student") {
			if (!formState.targetCompanies.length) {
				toast.error("Please enter at least one target company!");
				return;
			}
			if (!formState.preferredTechStack.length) {
				toast.error("Please enter at least one tech stack!");
				return;
			}
		}

		if (authUser.role === "alumni") {
			if (!formState.currentCompany.trim()) {
				toast.error("Current Company is required!");
				return;
			}
			if (!formState.roleAtCompany.trim()) {
				toast.error("Role at Company is required!");
				return;
			}
		}

		onboardingMutation(formState);
	};


	const handleRandomAvatar = () => {
		const idx = Math.floor(Math.random() * 100) + 1;
		let randomAvatar = `https://api.dicebear.com/10.x/adventurer-neutral/svg?seed=${idx}`;
		setFormState({ ...formState, profilePic: randomAvatar });
		toast.success("Random Avatar Generated!")
	}

	return (
		<div className="min-h-screen bg-base-100 flex items-center justify-center p-4">
			<div className="card bg-base-200 w-full max-w-3xl shadow-xl">
				<div className="card-body p-6 sm:p-8">
					<h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">Complete Your Profile</h1>

					<form onSubmit={handleSubmit} className="space-y-6">

						{/* PROFILE PIC CONTAINER */}

						<div className="flex flex-col items-center justify-center space-y-4">

							{/* IMAGE PREVIEW */}

							<div className="size-32 rounded-full bg-base-300 overflow-hidden">
								{formState.profilePic ? (
									<img
										src={formState.profilePic}
										alt="Profile Preview"
										className="w-full h-full object-cover"
									/>
								) : (
									<div className="flex items-center justify-center h-full">
										<CameraIcon className="size-12 text-base-content opacity-40" />
									</div>
								)}
							</div>

							{/* Generate Random Avatar BTN */}
							<div className="flex items-center gap-2">
								<button type="button" onClick={handleRandomAvatar} className="btn btn-accent">
									<ShuffleIcon className="size-4 mr-2" />
									Generate Random Avatar
								</button>
							</div>
						</div>

						{/* FULL NAME */}
						<div className="form-control">
							<label className="label">
								<span className="label-text">Full Name</span>
							</label>
							<input
								type="text"
								name="fullName"
								value={formState.fullName}
								onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
								className="input input-bordered w-full"
								placeholder="Your full name"
								required
							/>
						</div>

						{/* BIO */}
						<div className="form-control">
							<label className="label">
								<span className="label-text">Bio</span>
							</label>
							<textarea
								name="bio"
								value={formState.bio}
								onChange={(e) => setFormState({ ...formState, bio: e.target.value })}
								className="textarea textarea-bordered h-24"
								placeholder="Tell others about yourself and your goals"
								required
							/>
						</div>

						{/* CONDITIONAL FIELDS BASED ON ROLE */}
						{authUser?.role === "student" && (
							<>
								{/* TARGET COMPANIES */}
								<div className="form-control">
									<label className="label">
										<span className="label-text">Target Companies</span>
									</label>
									<input
										type="text"
										placeholder="Google, Amazon, Microsoft"
										value={formState.targetCompanies.join(", ")}
										onChange={(e) =>
											setFormState({
												...formState,
												targetCompanies: e.target.value.split(",").map(c => c.trim())
											})
										}
										className="input input-bordered w-full"
										
									/>
									<p className="text-xs opacity-70 mt-1">Separate multiple companies with commas</p>
								</div>


								{/* PREFERRED TECH STACK */}
								<div className="form-control">
									<label className="label">
										<span className="label-text">Preferred Tech Stack</span>
									</label>
									<input
										type="text"
										placeholder="JavaScript, React, Node.js"
										value={formState.preferredTechStack.join(", ")}
										onChange={(e) =>
											setFormState({
												...formState,
												preferredTechStack: e.target.value.split(",").map(s => s.trim())
											})
										}
										className="input input-bordered w-full"
										
									/>
									<p className="text-xs opacity-70 mt-1">Separate multiple tech stacks with commas</p>
								</div>

							</>
						)}

						{authUser?.role === "alumni" && (
							<>
								{/* CURRENT COMPANY */}
								<div className="form-control">
									<label className="label">
										<span className="label-text">Current Company</span>
									</label>
									<input
										type="text"
										placeholder="Your current company"
										value={formState.currentCompany}
										onChange={(e) => setFormState({ ...formState, currentCompany: e.target.value })}
										className="input input-bordered w-full"
										required
									/>
								</div>

								{/* ROLE AT COMPANY */}
								<div className="form-control">
									<label className="label">
										<span className="label-text">Role at Company</span>
									</label>
									<input
										type="text"
										placeholder="Your role at company"
										value={formState.roleAtCompany}
										onChange={(e) => setFormState({ ...formState, roleAtCompany: e.target.value })}
										className="input input-bordered w-full"
										required
									/>
								</div>
							</>
						)}

						{/* SUBMIT BUTTON */}

						<button className="btn btn-primary w-full" disabled={isPending} type="submit">
							{!isPending ? (
								<>
									<ShipWheelIcon className="size-5 mr-2" />
									Complete Onboarding
								</>
							) : (
								<>
									<LoaderIcon className="animate-spin size-5 mr-2" />
									Onboarding...
								</>
							)}
						</button>
					</form>
				</div>
			</div>
		</div>
	);
};

export default OnBoardingPage;
