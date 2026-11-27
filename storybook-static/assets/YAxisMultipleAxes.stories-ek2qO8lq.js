import{R as t}from"./iframe-DU0wimxA.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CNUAUpgZ.js";import{R as l}from"./zIndexSlice-DcGobFb9.js";import{C as x}from"./ComposedChart-DNUOWSz2.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-QZ9wjEuI.js";import{L as a}from"./Line-CAzN22i4.js";import{X as c}from"./XAxis-Cvp-IpQo.js";import{T as g}from"./Tooltip-Lpyuy0Ac.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYrBYa5y.js";import"./get-CjriyByo.js";import"./Label-ycfT8cG6.js";import"./Text-ZFsod_33.js";import"./ZIndexLayer-Y39bK-du.js";import"./index-BcBKUfYe.js";import"./index-DS40BHHR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DZC9GHZo.js";import"./throttle-BHSuhKdQ.js";import"./axisSelectors-CMR3euqR.js";import"./diverging-UMsQDkLW.js";import"./CartesianAxis-B6USg7kk.js";import"./Layer-BkQbHrP5.js";import"./types-DJWktfUe.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./renderedTicksSlice-C5g3JKEJ.js";import"./index-BnOYol9-.js";import"./index-JVc_uasj.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BJjkSfD3.js";import"./index-CJXdMi0A.js";import"./fillDefinitions-CFMSlaX4.js";import"./CartesianChart-kf2kG14P.js";import"./chartDataContext-CJLR_SBT.js";import"./CategoricalChart-BQU7QnrK.js";import"./dataEntryStyles-_GdMy3Uj.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CkOQhpNI.js";import"./useAnimationId-D946wJxJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BIuH-Vv9.js";import"./tooltipContext-DvMOrxxa.js";import"./ErrorBarContext-BzhpOuI2.js";import"./activeStyles-W9LY4R32.js";import"./SetGraphicalItem-DpE5X96E.js";import"./getZIndexFromUnknown-DKyJXBCK.js";import"./useEffectiveDataKey-B2rKE6IT.js";import"./omit-ZMhnVTJU.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-w0OEs1_n.js";import"./Curve-I_v8OYtE.js";import"./step-CaFeKSM8.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BHvMU7Hk.js";import"./Dot-BUX9ZzPc.js";import"./Symbols-ocvoXSXL.js";import"./symbol-Dg_9EhD2.js";import"./useElementOffset-wVh8qtm7.js";import"./uniqBy-C90fmdbY.js";import"./iteratee-K-NMUhhR.js";import"./Cross-DqJvO5_5.js";import"./Sector-CqgxOvFl.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
