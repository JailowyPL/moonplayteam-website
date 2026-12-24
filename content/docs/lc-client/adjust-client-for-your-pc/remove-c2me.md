---
title: Troubleshoot C2ME
description: Test the LC Client profile without C2ME if chunk loading is unstable.
---

The MoonPlay Team guide suggests testing the profile without **C2ME** if it is unstable during chunk loading or world generation. Results depend on the PC and the rest of the pack; removing it is not a guaranteed performance improvement.

Consider this troubleshooting step if Minecraft crashes while loading or generating chunks, or if the problem began after adding shaders or extra mods.

> Removing a mod changes the pack. Back up important worlds first, and restore the original profile if the change causes new problems.

## Remove it from a CurseForge profile

1. Close Minecraft.
2. In the CurseForge app, open the LC Client profile menu and choose **Open Folder**.
3. Open the profile's `mods` folder and find the file with `c2me` in its name.
4. Move the file outside the `mods` folder so you can restore it later.
5. Launch the same profile and compare loading and stability in the same world.

## Remove it from a Modrinth profile

1. Close Minecraft.
2. In the Modrinth app, open the profile menu and choose **Open Folder**.
3. Open the profile's `mods` folder and find the file with `c2me` in its name.
4. Move the file outside the `mods` folder rather than permanently deleting it.
5. Launch the profile and compare loading and stability in the same world.

If this change does not help, restore the mod before trying a different adjustment.
