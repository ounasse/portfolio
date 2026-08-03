let loadingHandler = null;

export const setLoadingHandler = (handler) => {
    loadingHandler = handler;
};

export const showLoading = () => {
    if (loadingHandler) loadingHandler(true);
};

export const hideLoading = () => {
    if (loadingHandler) loadingHandler(false);
};