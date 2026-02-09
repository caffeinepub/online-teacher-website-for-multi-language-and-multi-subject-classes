import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
    email : ?Text;
  };

  type BookingRequest = {
    name : Text;
    email : Text;
    preferredLanguage : Text;
    subject : Text;
    message : Text;
    preferredTime : ?Text;
    timestamp : Int;
  };

  type TeacherProfile = {
    name : Text;
    bio : Text;
    languages : [Text];
    subjects : [Text];
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let bookingRequests = Map.empty<Nat, BookingRequest>();
  var bookingIdCounter = 0;

  var teacherProfile : TeacherProfile = {
    name = "Default Teacher";
    bio = "This is a default bio.";
    languages = ["English"];
    subjects = ["General"];
  };

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Booking Request Management
  func validateInputs(bookingRequest : BookingRequest) {
    if (bookingRequest.name.size() < 3) { Runtime.trap("Invalid name: Must be at least 3 characters") };
    if (bookingRequest.email.size() < 5) { Runtime.trap("Invalid email: Must be at least 5 characters") };
    let atPresent = bookingRequest.email.toArray().find(func(c) { c == '@' }) != null;
    if (not atPresent) { Runtime.trap("Invalid email: Email must contain '@'") };
    if (bookingRequest.preferredLanguage.size() == 0) { Runtime.trap("Invalid language: Cannot be empty") };
    if (bookingRequest.subject.size() == 0) { Runtime.trap("Invalid subject: Cannot be empty") };
    if (bookingRequest.message.size() < 15) { Runtime.trap("Invalid message: Must be at least 15 characters") };
    switch (bookingRequest.preferredTime) {
      case (null) {};
      case (?time) {
        if (time.size() == 0) { Runtime.trap("Invalid time preference: Cannot be empty, use null instead") };
      };
    };
  };

  public shared ({ caller }) func submitBookingRequest(request : BookingRequest) : async () {
    // No authorization check - anyone including guests can submit booking requests
    validateInputs(request);
    bookingIdCounter := bookingIdCounter + 1;
    let requestWithTimestamp = { request with timestamp = Time.now() };
    bookingRequests.add(bookingIdCounter, requestWithTimestamp);
  };

  public query ({ caller }) func listBookingRequests() : async [BookingRequest] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view booking requests");
    };
    bookingRequests.values().toArray();
  };

  // Teacher Profile Management
  public query ({ caller }) func getTeacherProfile() : async TeacherProfile {
    // No authorization check - teacher profile is public information
    teacherProfile;
  };

  public shared ({ caller }) func updateTeacherProfile(profile : TeacherProfile) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update teacher profile");
    };
    teacherProfile := profile;
  };
};
