import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BookingRequest {
    preferredLanguage: string;
    subject: string;
    name: string;
    email: string;
    message: string;
    preferredTime?: string;
    timestamp: bigint;
}
export interface UserProfile {
    name: string;
    email?: string;
}
export interface TeacherProfile {
    bio: string;
    subjects: Array<string>;
    name: string;
    languages: Array<string>;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getTeacherProfile(): Promise<TeacherProfile>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listBookingRequests(): Promise<Array<BookingRequest>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitBookingRequest(request: BookingRequest): Promise<void>;
    updateTeacherProfile(profile: TeacherProfile): Promise<void>;
}
