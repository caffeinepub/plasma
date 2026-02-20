import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ShoeListing {
    id: bigint;
    owner: Principal;
    name: string;
    imageId: bigint;
    price: bigint;
}
export interface backendInterface {
    addShoeListing(name: string, price: bigint, imageId: bigint): Promise<bigint>;
    deleteShoeListing(listingId: bigint): Promise<void>;
    getAllListings(): Promise<Array<ShoeListing>>;
    getUserListings(user: Principal): Promise<Array<ShoeListing>>;
    updateShoeListing(listingId: bigint, name: string, price: bigint): Promise<void>;
}
