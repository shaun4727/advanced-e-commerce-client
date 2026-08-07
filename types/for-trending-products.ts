export interface Brand {
    _id: string;
    name: string;
}

export interface Specification {
    material: string;
    manufacturer: string;
    warranty: string;
}

export interface Product {
    _id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    offerPrice?: number;
    stock: number;
    weight: number;
    category: string;
    imageUrls: string[];
    isActive: boolean;
    shop: string;
    averageRating: number;
    ratingCount: number;
    availableColors: string[];
    specification: Specification;
    keyFeatures: string[];
    brand: Brand;
    createdAt: string;
    updatedAt: string;
}

export interface VisibleSlidesConfig {
    mobile?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
}
