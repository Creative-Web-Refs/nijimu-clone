import { LinearFilter, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderTarget } from "three";

export function makeCyberGlow(renderer){
  const options={minFilter:LinearFilter,magFilter:LinearFilter};
  const light=new WebGLRenderTarget(1,1,options);
  const horizontal=new WebGLRenderTarget(1,1,{...options,depthBuffer:false});
  const filter=new ShaderMaterial({
    uniforms:{source:{value:null},direction:{value:new Vector2()}},
    vertexShader:`
      varying vec2 point;
      void main(){point=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader:`
      varying vec2 point;
      uniform sampler2D source;
      uniform vec2 direction;
      void main(){
        vec3 light=texture2D(source,point).rgb*.227027;
        light+=(texture2D(source,point+direction*1.384615).rgb+texture2D(source,point-direction*1.384615).rgb)*.316216;
        light+=(texture2D(source,point+direction*3.230769).rgb+texture2D(source,point-direction*3.230769).rgb)*.070270;
        gl_FragColor=vec4(light,1.);
      }
    `,
    depthTest:false,depthWrite:false,toneMapped:false,
  });
  const geometry=new PlaneGeometry(2,2);
  const pass=new Scene();
  const camera=new OrthographicCamera(-1,1,1,-1,0,1);
  pass.add(new Mesh(geometry,filter));

  return {
    light,
    resize(width,height){
      const w=Math.max(1,Math.ceil(width/4)), h=Math.max(1,Math.ceil(height/4));
      light.setSize(w,h);
      horizontal.setSize(w,h);
    },
    blur(){
      const spread=Math.max(1.35,light.height*.013);
      filter.uniforms.source.value=light.texture;
      filter.uniforms.direction.value.set(spread/light.width,0);
      renderer.setRenderTarget(horizontal);
      renderer.render(pass,camera);
      filter.uniforms.source.value=horizontal.texture;
      filter.uniforms.direction.value.set(0,spread/light.height);
      renderer.setRenderTarget(light);
      renderer.render(pass,camera);
    },
    dispose(){
      light.dispose();
      horizontal.dispose();
      filter.dispose();
      geometry.dispose();
    },
  };
}
