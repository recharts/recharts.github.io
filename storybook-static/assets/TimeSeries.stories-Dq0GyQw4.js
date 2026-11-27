import{R as e}from"./iframe-DU0wimxA.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Cvp-IpQo.js";import{R as h}from"./zIndexSlice-DcGobFb9.js";import{C as g}from"./ComposedChart-DNUOWSz2.js";import{L as x}from"./Line-CAzN22i4.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-UMsQDkLW.js";import{T as V}from"./Tooltip-Lpyuy0Ac.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYrBYa5y.js";import"./get-CjriyByo.js";import"./CartesianAxis-B6USg7kk.js";import"./Layer-BkQbHrP5.js";import"./Text-ZFsod_33.js";import"./ZIndexLayer-Y39bK-du.js";import"./index-BcBKUfYe.js";import"./index-DS40BHHR.js";import"./Label-ycfT8cG6.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DZC9GHZo.js";import"./throttle-BHSuhKdQ.js";import"./types-DJWktfUe.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./renderedTicksSlice-C5g3JKEJ.js";import"./index-BnOYol9-.js";import"./index-JVc_uasj.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-CMR3euqR.js";import"./RechartsWrapper-BJjkSfD3.js";import"./index-CJXdMi0A.js";import"./fillDefinitions-CFMSlaX4.js";import"./CartesianChart-kf2kG14P.js";import"./chartDataContext-CJLR_SBT.js";import"./CategoricalChart-BQU7QnrK.js";import"./getRadiusAndStrokeWidthFromDot-w0OEs1_n.js";import"./Curve-I_v8OYtE.js";import"./step-CaFeKSM8.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-_GdMy3Uj.js";import"./ActivePoints-BHvMU7Hk.js";import"./Dot-BUX9ZzPc.js";import"./activeStyles-W9LY4R32.js";import"./useAnimationId-D946wJxJ.js";import"./Symbols-ocvoXSXL.js";import"./symbol-Dg_9EhD2.js";import"./ErrorBarContext-BzhpOuI2.js";import"./SetGraphicalItem-DpE5X96E.js";import"./ActiveShapeUtils-BIuH-Vv9.js";import"./useEffectiveDataKey-B2rKE6IT.js";import"./useElementOffset-wVh8qtm7.js";import"./uniqBy-C90fmdbY.js";import"./iteratee-K-NMUhhR.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DqJvO5_5.js";import"./Rectangle-CkOQhpNI.js";import"./util-Dxo8gN5i.js";import"./Sector-CqgxOvFl.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
