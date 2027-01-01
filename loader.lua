local BASE_URL = "https://roblox-ten-beta.vercel.app/astro"

local options = ...
if type(options) ~= "table" or options.load ~= "Astro Dream Gui" then
    warn('[Astro Dream Gui] run the loader with {load = "Astro Dream Gui"}')
    return
end

local ok, err = pcall(function()
    local chunk = assert(loadstring(game:HttpGet(BASE_URL .. "/loader.lua"), "=astro"))
    chunk()
end)
if not ok then
    warn("[Astro Dream Gui] " .. tostring(err))
end
