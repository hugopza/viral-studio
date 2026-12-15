import bpy
s=bpy.context.scene
s.render.engine='BLENDER_EEVEE'
s.render.resolution_x=144
s.render.resolution_y=256
s.render.filepath='//output/blender/probe.png'
bpy.ops.render.render(write_still=True)
