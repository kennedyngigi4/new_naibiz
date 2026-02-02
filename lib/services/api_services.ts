

const APIServices = {

    post: async function (url: string, data: FormData | Record<string, any>, token?: string | null): Promise<any> {
        try {

            const isFormData = data instanceof FormData;

            const headers: Record<string, any> = {}
            if(!isFormData) { 
                headers["Content-Type"] = "application/json";
            }
            if(token) {
                headers["Authorization"] = `Token ${token}`;
            }

            const response = await fetch(`${process.env.NEXT_PUBLIC_APIURL}/${url}`, {
                method: "POST",
                body: isFormData ? data : JSON.stringify(data),
                headers: headers
            });

            const resp = await response.json()

            if (!response.ok) {
                return {
                    success: false,
                    message: resp?.error || resp?.detail || "Request failed",
                    errors: resp,
                };
            }

            return resp;

        } catch (error: any) {
            return {
                success: false,
                message: error?.message || "Network error",
            };
        }
    },


    get: async function (url: string, token?: string | null): Promise<any> {
        try {

            const headers: Record<string, any> = {};
            if(token){
                headers["Authorization"] = `Token ${token}`;
            }

            const response = await fetch(`${process.env.NEXT_PUBLIC_APIURL}/${url}`, {
                method: "GET",
                headers: headers
            });
            const resp = await response.json()

            if (!response.ok) {
                return {
                    success: false,
                    message: resp?.error || resp?.detail || "Request failed",
                    errors: resp,
                };
            }

            return resp;

        } catch (error: any) {
            return {
                success: false,
                message: error?.message || "Network error",
            };
        }
    },
}


export default APIServices;
