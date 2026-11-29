import{R as e}from"./iframe-BgD0biHC.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-C0r0k9hP.js";import{R as h}from"./zIndexSlice-BettTads.js";import{C as g}from"./ComposedChart-DpnswGVg.js";import{L as x}from"./Line-Dt6CrA7e.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-CYZ0mrBK.js";import{T as V}from"./Tooltip-BotKx58W.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcSrI8CX.js";import"./get-CjriyByo.js";import"./CartesianAxis-CwOerQ1p.js";import"./Layer-Cz3kdabl.js";import"./Text-8PCdTBA4.js";import"./ZIndexLayer-DdTBldD4.js";import"./index-Bl0jPA8i.js";import"./index-DuiOVJoV.js";import"./Label-Bu1i19_C.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C7FtG6UM.js";import"./redux-toolkit.esm-CSS5ud6E.js";import"./types-CBCzF0VQ.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./renderedTicksSlice-19BwiKKK.js";import"./index--TQx7Nd3.js";import"./index-CndEHob8.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-CtCD2lOa.js";import"./RechartsWrapper-BW6q89nS.js";import"./index-CY1xdi5s.js";import"./fillDefinitions-7G4N8qkT.js";import"./CartesianChart-CFqr7SE_.js";import"./chartDataContext-DU9Ud_X3.js";import"./CategoricalChart-pPElGxeP.js";import"./getRadiusAndStrokeWidthFromDot-DlcVS9WU.js";import"./Curve-BrhVhlZK.js";import"./step-CPGW8mP7.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-mkjJcSy3.js";import"./ActivePoints-DqwdTWVB.js";import"./Dot-DhdI43N1.js";import"./activeStyles-ofCSQWfI.js";import"./useAnimationId-C-wiln12.js";import"./Symbols-CCgZ9KIo.js";import"./symbol-BctooTqv.js";import"./ErrorBarContext-B1QSLP7Q.js";import"./SetGraphicalItem-5ojDuFfo.js";import"./ActiveShapeUtils-GvSpNpQ-.js";import"./useEffectiveDataKey-Caw955Ie.js";import"./getUniqPayload-Bh8niDeJ.js";import"./uniqBy-DCSufb1x.js";import"./iteratee-CvME9V76.js";import"./isArguments-yB-y1yaH.js";import"./Cross-BZeQR4iw.js";import"./Rectangle-BoveW5nT.js";import"./util-Dxo8gN5i.js";import"./Sector-CNck4wW4.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
