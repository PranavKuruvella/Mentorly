export const capitialize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

export const getAvatarUrl = (url, fallbackSeed = "10") => {
  if (!url || url.includes("avatar.iran.liara.run")) {
    return `https://api.dicebear.com/10.x/adventurer-neutral/svg?seed=${fallbackSeed}`;
  }
  return url;
};