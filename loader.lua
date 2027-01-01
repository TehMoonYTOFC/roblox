local BASE_URL = "https://roblox-ten-beta.vercel.app"))()"

if BASE_URL == "astro-dream-gui.vercel.app" then
    warn("[astro loader] BASE_URL is set! Loading")
    return
end

local ok, err = pcall(function()
    local chunk = assert(loadstring(game:HttpGet(BASE_URL .. "/api/astro"), "=astro"))
    chunk()
end)
if not ok then
    warn("[astro loader] " .. tostring(err))
end
