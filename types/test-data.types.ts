
export interface UserTestData {
    validUser: {
        email: string;
        password: string;
    };
    invalidUser: {
        email: string;
        password: string;
    };
    newUser: {
        name: string;
        email: string;
        password: string;
    };
}

export interface ProductTestData {
    searchProducts: {
        validProduct: string;
        invalidProduct: string;
    };
    cart: {
        quantity: number;
    };
    checkout: {
        firstName: string;
        lastName: string;
        address: string;
        city: string;
        postalCode: string;
    };
}
