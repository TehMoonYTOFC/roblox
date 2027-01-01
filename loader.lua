local BASE_URL = "https://vercel.com/moon-s-scripts/roblox"

if BASE_URL == "" then
    warn("[astro loader] BASE_URL is not set")
    return
end

local ok, err = pcall(function()
    local chunk = assert(loadstring(game:HttpGet(BASE_URL .. "/api/astro"), "=astro"))
    chunk()
end)
if not ok then
    warn("[astro loader] " .. tostring(err))
end
