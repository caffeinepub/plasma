import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Principal "mo:core/Principal";

actor {
  type ShoeListing = {
    id : Nat;
    name : Text;
    price : Nat;
    imageId : Nat;
    owner : Principal;
  };

  module ShoeListing {
    public func compare(listing1 : ShoeListing, listing2 : ShoeListing) : Order.Order {
      Nat.compare(listing1.id, listing2.id);
    };
  };

  let listings = Map.empty<Nat, ShoeListing>();

  var nextListingId = 0;

  public shared ({ caller }) func addShoeListing(name : Text, price : Nat, imageId : Nat) : async Nat {
    let listingId = nextListingId;
    let newListing : ShoeListing = {
      id = listingId;
      name;
      price;
      imageId;
      owner = caller;
    };
    listings.add(listingId, newListing);
    nextListingId += 1;
    listingId;
  };

  public query ({ caller }) func getAllListings() : async [ShoeListing] {
    listings.values().toArray().sort();
  };

  public query ({ caller }) func getUserListings(user : Principal) : async [ShoeListing] {
    listings.values().filter(func(listing) { listing.owner == user }).toArray();
  };

  public shared ({ caller }) func updateShoeListing(listingId : Nat, name : Text, price : Nat) : async () {
    switch (listings.get(listingId)) {
      case (null) { Runtime.trap("Listing not found") };
      case (?listing) {
        if (listing.owner != caller) {
          Runtime.trap("Only the owner can update this listing");
        };
        let updatedListing : ShoeListing = {
          listing with
          name;
          price;
        };
        listings.add(listingId, updatedListing);
      };
    };
  };

  public shared ({ caller }) func deleteShoeListing(listingId : Nat) : async () {
    switch (listings.get(listingId)) {
      case (null) { Runtime.trap("Listing not found") };
      case (?listing) {
        if (listing.owner != caller) {
          Runtime.trap("Only the owner can delete this listing");
        };
        listings.remove(listingId);
      };
    };
  };
};
