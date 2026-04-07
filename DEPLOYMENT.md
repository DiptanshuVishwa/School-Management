# Deployment Guide

You can easily deploy this backend on modern platforms like Render or Railway.

## Deploying to Render
1. Create a [Render](https://render.com) account.
2. Under Dashboard, click **New +** and select **Web Service**.
3. Connect your GitHub repository containing this codebase.
4. Set the following in Render's configuration:
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. In the **Environment Variables** section, add your production variables:
   - `DB_HOST`: Your managed MySQL host
   - `DB_USER`: Your DB user
   - `DB_PASSWORD`: Your DB password
   - `DB_NAME`: Your DB name
   - `DB_PORT`: `3306` (or provided port by your host)
6. Click **Create Web Service**.

## Database Hosting
You need a MySQL database accessible from the internet. Render does not provide native MySQL, but platforms like **Railway** do.
1. In Railway, click **New > Database > Add MySQL**.
2. Copy the database connection details.
3. Add those details to your Environment Variables on Render or your Web App on Railway.
4. Lastly, remember to run the table creation script (`init_db.sql`) on your production database using a tool like **DBeaver**, **MySQL Workbench**, or your cloud provider's console before using the API.
