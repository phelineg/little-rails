"""Export the Blender library in local coordinates, preserving sharp edges and curved normals."""
import bpy, json,base64,struct
from pathlib import Path
out={}
for name in ['X2000','Coach','CabCoach','Bistro','TGV','Duplex','DuplexCentre','DuplexEnd','SJDoor','TGVDoor','Sentosa','SentosaDoor']+[k+t for k in ['N700S','ETR1000','ER1','C30','X3','Steam'] for t in ['','Car','Door']]:
    obj=bpy.data.objects[name].evaluated_get(bpy.context.evaluated_depsgraph_get())
    mesh=obj.to_mesh()
    mesh.calc_loop_triangles()
    normals=[l.vector.copy() for l in mesh.corner_normals]
    mats=[bytes(round(255*min(1,max(0,a))**(1/2.2)) for a in m.diffuse_color[:3]) for m in mesh.materials]
    data=bytearray();faces=bytearray();indexed={}
    # -128 is reserved in the normal stream for passenger windows. Their
    # planar normal needs only its sign, leaving the colour bytes for UVs.
    window_bounds={}
    split=name in ('C30Door','SentosaDoor','X3Door')
    right=bytearray()
    for t in mesh.loop_triangles:
        c=mats[t.material_index]
        # The WebGL crank draws the spokes in motion, Blender shows them at rest.
        if name=='Steam' and mesh.materials[t.material_index].name=='#44494d':continue
        dst=right if split and mesh.polygons[t.polygon_index].center.x>0 else faces
        for ix,loop in zip(t.vertices,t.loops):
            x,y,z=mesh.vertices[ix].co
            a,b,d=normals[loop]
            n=(round(a*127),round(d*127),round(-b*127))
            rgb=c
            if mesh.materials[t.material_index].name=='#152b41':
                idx=t.polygon_index
                if idx not in window_bounds:
                    xs,_,zs=zip(*(mesh.vertices[j].co for j in mesh.polygons[idx].vertices))
                    window_bounds[idx]=(min(xs),min(zs),max(xs)-min(xs),max(zs)-min(zs))
                left,base,width,height=window_bounds[idx]
                n=(-128,0,127 if y<0 else -127)
                rgb=bytes([round((x-left)*255/max(.001,width)),round((z-base)*255/max(.001,height)),min(255,round(width*139))])
            v=struct.pack('<hhhbbb',round(x*1000),round(z*1000),round(-y*1000),*n)+rgb
            if v not in indexed:
                indexed[v]=len(indexed)
                data.extend(v)
            dst.extend(struct.pack('<H',indexed[v]))
    out[name]=[base64.b64encode(k).decode('ascii') for k in (data,faces+right)]
    if split:out[name].append(len(faces)//2)
    print(name,len(indexed),'indexed vertices',len(faces)//6,'triangles')
    obj.to_mesh_clear()
Path(__file__).with_name('models.js').write_text('const models='+json.dumps(out,separators=(',',':'))+';\n',encoding='utf-8')

