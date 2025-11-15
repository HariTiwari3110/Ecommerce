async function callAPI(URL, requestMethod, payload = {}) {
    try {
        // Only check token for protected routes
        const isProtected = !URL.startsWith("auth/");
        const token = sessionStorage.getItem("token");

        if (isProtected && !token) {
            throw new Error("No authorization token found");
        }

        const fullURL = `http://localhost:3000/${URL}`;

        let options = {
            method: requestMethod.toUpperCase(),
            headers: {}
        };

        if (isProtected) {
            options.headers["authorization"] = token;
        }

        if (requestMethod.toLowerCase() === "post") {
            options.headers["content-type"] = "application/json";
            options.body = JSON.stringify(payload);
        }

        const response = await fetch(fullURL, options);

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Server error: ${response.status} - ${text}`);
        }

        return await response.json();

    } catch (err) {
        console.error("callAPI Error:", err);
        return { error: true, message: err.message || "Unknown error" };
    }
}
   async function loadMenu(menuname){
    if(menuname.toLowerCase() == "customer"){
        menuFile="customermenu.html"
    }
    else if(menuname.toLowerCase() == "vendor"){
        menuFile="vendormenu.html"
    }
    const headerObj = document.createElement("div");
    headerObj.setAttribute("id", "header");

    const bodyObj = document.getElementsByTagName("body")[0];
    bodyObj.insertBefore(headerObj, bodyObj.firstChild);

    const response = await fetch(menuFile);
    const responseText = await response.text();

    headerObj.innerHTML = responseText;
}
