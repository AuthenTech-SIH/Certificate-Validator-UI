# In Docker, your container is an isolated environment — it doesn’t have Live Server or VS Code (the way we are typically useing to run our frontend).
# So, we need something inside the container that can do the same job: serve your HTML/CSS/JS files to a browser.
# That “something” is Nginx

FROM nginx:alpine

# /usr/share/nginx/html → this is the default folder Nginx serves. Anything you put here will be available on the browser when the container runs.
COPY . /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]