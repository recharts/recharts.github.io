import{r as f,R as e}from"./iframe-DU0wimxA.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CNUAUpgZ.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DcGobFb9.js";import{C as k}from"./ComposedChart-DNUOWSz2.js";import{X as K}from"./XAxis-Cvp-IpQo.js";import{L as v}from"./Legend-DvQcgtFq.js";import{B as a}from"./Bar-QZ9wjEuI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYrBYa5y.js";import"./get-CjriyByo.js";import"./Label-ycfT8cG6.js";import"./Text-ZFsod_33.js";import"./ZIndexLayer-Y39bK-du.js";import"./index-BcBKUfYe.js";import"./index-DS40BHHR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DZC9GHZo.js";import"./throttle-BHSuhKdQ.js";import"./axisSelectors-CMR3euqR.js";import"./diverging-UMsQDkLW.js";import"./CartesianAxis-B6USg7kk.js";import"./Layer-BkQbHrP5.js";import"./types-DJWktfUe.js";import"./getClassNameFromUnknown-vPJFmTf3.js";import"./renderedTicksSlice-C5g3JKEJ.js";import"./index-BnOYol9-.js";import"./index-JVc_uasj.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BJjkSfD3.js";import"./index-CJXdMi0A.js";import"./fillDefinitions-CFMSlaX4.js";import"./CartesianChart-kf2kG14P.js";import"./chartDataContext-CJLR_SBT.js";import"./CategoricalChart-BQU7QnrK.js";import"./Symbols-ocvoXSXL.js";import"./symbol-Dg_9EhD2.js";import"./path-BBMZd4YL.js";import"./useElementOffset-wVh8qtm7.js";import"./uniqBy-C90fmdbY.js";import"./iteratee-K-NMUhhR.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-_GdMy3Uj.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CkOQhpNI.js";import"./useAnimationId-D946wJxJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BIuH-Vv9.js";import"./tooltipContext-DvMOrxxa.js";import"./ErrorBarContext-BzhpOuI2.js";import"./activeStyles-W9LY4R32.js";import"./SetGraphicalItem-DpE5X96E.js";import"./getZIndexFromUnknown-DKyJXBCK.js";import"./useEffectiveDataKey-B2rKE6IT.js";import"./omit-ZMhnVTJU.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
