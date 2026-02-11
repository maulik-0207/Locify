export const baseURL = "http://127.0.0.1:8000";
export const baseProxyURL = "/backend";
export const apiVersion = "v1"

// Auth URLs
export const loginURL = `${baseProxyURL}/api/${apiVersion}/accounts/login/`;
export const logoutURL = `${baseProxyURL}/api/${apiVersion}/accounts/logout/`;
export const registerURL = `${baseProxyURL}/api/${apiVersion}/accounts/register/`;
export const verify_AccountURL = `${baseProxyURL}/api/${apiVersion}/accounts/verify-account/`;
export const resend_Verification_LinkURL = `${baseProxyURL}/api/${apiVersion}/accounts/resend-verification-link/`;
export const forgotPasswordURL = `${baseProxyURL}/api/${apiVersion}/accounts/forgot-password/`;
export const resetPasswordURL = `${baseProxyURL}/api/${apiVersion}/accounts/reset-password/`;
export const userURL = `${baseProxyURL}/api/${apiVersion}/accounts/user/`;

// Settings URLs
export const profileURL = `${baseProxyURL}/api/${apiVersion}/accounts/edit-profile/`;
export const shopURL = `${baseProxyURL}/api/${apiVersion}/shops/`;
export const shopImagesURL = `${baseProxyURL}/api/${apiVersion}/shops/images`;

// Product URLS
export const getProductURL = (id) => {return `${baseProxyURL}/api/${apiVersion}/products/${id}/`}
export const ProductsURL = `${baseProxyURL}/api/${apiVersion}/products/`;
export const productURL = (id) => {return `${baseProxyURL}/api/${apiVersion}/products/e/${id}/`}
export const productImagesURL = (id) => {return `${baseProxyURL}/api/${apiVersion}/products/e/${id}/images/`}
export const productImageURL = (prod_id, img_id) => {return `${baseProxyURL}/api/${apiVersion}/products/e/${prod_id}/images/${img_id}/`}
export const productFeaturesURL = (id) => {return `${baseProxyURL}/api/${apiVersion}/products/e/${id}/features/`}
export const productFeatureURL = (prod_id, feature_id) => {return `${baseProxyURL}/api/${apiVersion}/products/e/${prod_id}/features/${feature_id}/`}


export const productSearchURL = `${baseProxyURL}/api/${apiVersion}/products/search/`;
export const nearByProductURL = `${baseProxyURL}/api/${apiVersion}/products/near-by/`;
export const nearByShopURL = `${baseProxyURL}/api/${apiVersion}/shops/near-by/`;
export const shopDetailURL = (username) => {return `${baseProxyURL}/api/${apiVersion}/shops/${username}/`}
