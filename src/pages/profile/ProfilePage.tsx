import React, { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'

export const ProfilePage: React.FC = () => {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)

  if (!user) return null

  const profile = user.profile as any // Type assertion for demo

  return (
    <div className="min-h-screen relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Profile-specific floating elements */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full animate-morphing animation-delay-1000"></div>
        <div className="absolute bottom-32 left-16 w-48 h-48 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full animate-blob animation-delay-3000"></div>
        <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full animate-float animation-delay-2000"></div>
        
        {/* Geometric elements */}
        <div className="absolute top-40 left-1/4 w-20 h-20 border-2 border-emerald-300/30 rounded-lg rotate-45 animate-spin-slow"></div>
        <div className="absolute bottom-40 right-1/4 w-16 h-16 border-2 border-blue-300/30 rounded-full animate-bounce-gentle animation-delay-4000"></div>
        
        {/* Particle effects */}
        <div className="absolute top-1/3 left-1/2 w-6 h-6 bg-emerald-400/40 rounded-full animate-particle-float animation-delay-1500"></div>
        <div className="absolute bottom-1/3 right-1/2 w-4 h-4 bg-blue-400/40 rounded-full animate-particle-float animation-delay-3500"></div>
      </div>

      <div className="relative z-10 space-y-8">
        {/* Header Section */}
        <div className="glass-strong rounded-2xl p-8 hover-lift animate-fade-in-up">
          <div className="flex justify-between items-center">
            <div className="animate-slide-in-left">
              <h1 className="text-4xl font-bold gradient-text-blue mb-2">Profile</h1>
              <p className="text-gray-600 text-lg">
                Manage your personal information and account settings
              </p>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`${isEditing ? "btn-secondary" : "btn-primary"} px-6 py-3 text-lg font-semibold hover-glow animate-scale-in animation-delay-300 transition-all duration-300 transform hover:scale-105`}
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
        </div>

        {/* Profile Header Card */}
        <div className="glass-strong rounded-2xl p-8 hover-lift animate-fade-in-up animation-delay-200">
          <div className="flex items-center space-x-8">
            <div className="relative animate-scale-in animation-delay-500">
              {/* Profile Image with UI Avatars */}
              <div className="relative">
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile.firstName + ' ' + profile.lastName)}&size=120&background=3b82f6&color=ffffff&bold=true&format=svg`}
                  alt="Profile"
                  className="w-32 h-32 rounded-full border-4 border-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                />
                {/* Status indicator */}
                <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-3 border-white animate-pulse-slow"></div>
                {/* Floating ring */}
                <div className="absolute inset-0 w-32 h-32 rounded-full border-2 border-blue-400/30 animate-spin-slow"></div>
              </div>
            </div>
            <div className="flex-1 animate-slide-in-right animation-delay-700">
              <h2 className="text-3xl font-bold gradient-text mb-2">
                {profile.firstName} {profile.lastName}
              </h2>
              <div className="space-y-1">
                <p className="text-xl text-gray-700 font-medium">
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </p>
                <p className="text-lg text-blue-600 font-semibold">
                  {profile.rollNumber || profile.employeeId}
                </p>
                <p className="text-lg text-gray-600">
                  {profile.department}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="glass-strong rounded-2xl p-8 hover-lift animate-fade-in-up animation-delay-500">
          <div className="flex items-center mb-6 animate-slide-in-left animation-delay-700">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 animate-glow">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold gradient-text">
              Personal Information
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { label: 'First Name', value: profile.firstName, editable: true },
              { label: 'Last Name', value: profile.lastName, editable: true },
              { label: 'Email', value: user.email, editable: true },
              { label: 'Phone Number', value: profile.phoneNumber, editable: true },
              { label: user.role === 'student' ? 'Roll Number' : 'Employee ID', value: profile.rollNumber || profile.employeeId, editable: false },
              { label: 'Department', value: profile.department, editable: false }
            ].map((field, index) => (
              <div key={field.label} className={`animate-fade-in-up animation-delay-${800 + index * 100} interactive-card p-4 rounded-xl bg-white/50 hover:bg-white/70 transition-all duration-300`}>
                <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                  {field.label}
                </label>
                {isEditing && field.editable ? (
                  <input
                    type={field.label === 'Email' ? 'email' : field.label === 'Phone Number' ? 'tel' : 'text'}
                    className="input w-full text-lg font-medium hover-glow focus:scale-105 transition-all duration-300"
                    defaultValue={field.value}
                  />
                ) : (
                  <p className="text-gray-900 text-lg font-medium">{field.value}</p>
                )}
                {!field.editable && (
                  <p className="text-xs text-gray-500 mt-1 italic">This field cannot be edited</p>
                )}
              </div>
            ))}

            {user.role === 'student' && (
              <>
                <div className="animate-fade-in-up animation-delay-1400 interactive-card p-4 rounded-xl bg-white/50 hover:bg-white/70 transition-all duration-300">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Batch
                  </label>
                  <p className="text-gray-900 text-lg font-medium">{profile.batch}</p>
                  <p className="text-xs text-gray-500 mt-1 italic">This field cannot be edited</p>
                </div>

                <div className="animate-fade-in-up animation-delay-1500 interactive-card p-4 rounded-xl bg-white/50 hover:bg-white/70 transition-all duration-300">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Current Semester
                  </label>
                  <p className="text-gray-900 text-lg font-medium">{profile.semester}</p>
                  <p className="text-xs text-gray-500 mt-1 italic">This field cannot be edited</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Address Information */}
        <div className="glass-strong rounded-2xl p-8 hover-lift animate-fade-in-up animation-delay-1000">
          <div className="flex items-center mb-6 animate-slide-in-left animation-delay-1200">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center mr-4 animate-glow">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold gradient-text">
              Address Information
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="md:col-span-2 animate-fade-in-up animation-delay-1300 interactive-card p-4 rounded-xl bg-white/50 hover:bg-white/70 transition-all duration-300">
              <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                Street Address
              </label>
              {isEditing ? (
                <input
                  type="text"
                  className="input w-full text-lg font-medium hover-glow focus:scale-105 transition-all duration-300"
                  defaultValue={profile.address?.street}
                />
              ) : (
                <p className="text-gray-900 text-lg font-medium">{profile.address?.street}</p>
              )}
            </div>

            {[
              { label: 'City', value: profile.address?.city },
              { label: 'State', value: profile.address?.state },
              { label: 'ZIP Code', value: profile.address?.zipCode },
              { label: 'Country', value: profile.address?.country }
            ].map((field, index) => (
              <div key={field.label} className={`animate-fade-in-up animation-delay-${1400 + index * 100} interactive-card p-4 rounded-xl bg-white/50 hover:bg-white/70 transition-all duration-300`}>
                <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                  {field.label}
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    className="input w-full text-lg font-medium hover-glow focus:scale-105 transition-all duration-300"
                    defaultValue={field.value}
                  />
                ) : (
                  <p className="text-gray-900 text-lg font-medium">{field.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Parent/Guardian Information (for students) */}
        {user.role === 'student' && profile.parentContact && (
          <div className="glass-strong rounded-2xl p-8 hover-lift animate-fade-in-up animation-delay-1500">
            <div className="flex items-center mb-6 animate-slide-in-left animation-delay-1700">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mr-4 animate-glow">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold gradient-text">
                Parent/Guardian Information
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { label: "Father's Name", value: profile.parentContact.fatherName },
                { label: "Mother's Name", value: profile.parentContact.motherName },
                { label: 'Guardian Phone', value: profile.parentContact.guardianPhone },
                { label: 'Guardian Email', value: profile.parentContact.guardianEmail }
              ].map((field, index) => (
                <div key={field.label} className={`animate-fade-in-up animation-delay-${1800 + index * 100} interactive-card p-4 rounded-xl bg-white/50 hover:bg-white/70 transition-all duration-300`}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    {field.label}
                  </label>
                  {isEditing ? (
                    <input
                      type={field.label.includes('Email') ? 'email' : field.label.includes('Phone') ? 'tel' : 'text'}
                      className="input w-full text-lg font-medium hover-glow focus:scale-105 transition-all duration-300"
                      defaultValue={field.value}
                    />
                  ) : (
                    <p className="text-gray-900 text-lg font-medium">{field.value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Save Changes Button */}
        {isEditing && (
          <div className="glass-strong rounded-2xl p-6 animate-fade-in-up animation-delay-2000">
            <div className="flex justify-end space-x-6">
              <button
                onClick={() => setIsEditing(false)}
                className="btn-secondary px-8 py-3 text-lg font-semibold hover:scale-105 transition-all duration-300 animate-slide-in-right animation-delay-2200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Handle save logic here
                  setIsEditing(false)
                  // Show success message
                }}
                className="btn-primary px-8 py-3 text-lg font-semibold hover-glow hover:scale-105 transition-all duration-300 animate-scale-in animation-delay-2400"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Account Settings */}
        <div className="glass-strong rounded-2xl p-8 hover-lift animate-fade-in-up animation-delay-2000">
          <div className="flex items-center mb-6 animate-slide-in-left animation-delay-2200">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center mr-4 animate-glow">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold gradient-text">
              Account Settings
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button className="interactive-card p-6 rounded-xl bg-white/50 hover:bg-white/70 transition-all duration-300 animate-fade-in-up animation-delay-2400 group">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-800">Change Password</span>
              </div>
            </button>
            
            <button className="interactive-card p-6 rounded-xl bg-white/50 hover:bg-white/70 transition-all duration-300 animate-fade-in-up animation-delay-2600 group">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-800">Download Profile Data</span>
              </div>
            </button>
            
            <button className="interactive-card p-6 rounded-xl bg-red-50 hover:bg-red-100 border-2 border-red-200 hover:border-red-300 transition-all duration-300 animate-fade-in-up animation-delay-2800 group">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <span className="font-semibold text-red-600">Deactivate Account</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}