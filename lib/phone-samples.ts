// Flitz, GPT Live. Each hex digit is the relative loudness of 40 ms of the clip.
export const phoneSamples = {
  de: [
    { src: '/audio/lukas/de-callback-v1.mp3', levels: '00121ac9abdeeed7db543ca98596abdcca6ec353cda4434986478314ba747c74dd748c879acdfc71222211aea64851468dbafec355cd515dfe4785bcdb463dd5dec657a7bb5a6455872be67732421000000' },
    { src: '/audio/lukas/de-appointment-v1.mp3', levels: '0013b85ddb44dfa76caa355cdc662cb829cc9abccc66accdbcc977874438cb82685122211003956cddce8bfdbbc96bca66448dffc441111100efb6623aef6dd67cdca379949a15246975354331110010' },
    { src: '/audio/lukas/de-quote-v1.mp3', levels: '002b599bdceeed644ce55864ac94cbaaa9589659999a976641000000025efdaaa8ffecbb7ddbab7285ec91116aa658a642bbaaa99aacedcb97dd46a99cba327bb643675447765421000000' },
  ],
  en: [
    { src: '/audio/lukas/en-callback-v1.mp3', levels: '004d74a999d9269e7874c58fff86c74344997554310000000128d928dfcb9fc88bd76a8335ffe9764211103dcb74dfccbef62beee645ba61557886631000000' },
    { src: '/audio/lukas/en-appointment-v1.mp3', levels: '001bd37961dffdcc89b469ca9b973469359998876210111110002ff55fe836dffb9b9cbbaaa8cc728e654cfeb531ad96327605a85b565cb9642000000' },
    { src: '/audio/lukas/en-quote-v1.mp3', levels: '0024ca8accdecce9339b97416b49ec634ac946c87444335300001111112bfd3897e6315be963bcdc752bcddd7ab6468635fffda9ab611ddcccccdcbaaabcba78ec92765533121000000' },
  ],
  es: [
    { src: '/audio/lukas/es-callback-v1.mp3', levels: '0028b6a39d7ded617e54c95cc99876521006cccfecccabb9515a337ccdeff46c89bbbaaa873388311000000' },
    { src: '/audio/lukas/es-appointment-v1.mp3', levels: '002aab34cc9ccdb433fafb85cbb55c56fb7ac7655137642103cb9ba9ad813cc5b74c56ba49bfed865ded8759bc73ec87afca626623421000000' },
    { src: '/audio/lukas/es-quote-v1.mp3', levels: '0027bcc67dcdeda615fb36cb88ad88b35ab974688674743101000011010047b43dfbbb85be9cced66d639b7ad8bab957f76499935babdbc84ca66ba65ccdcdefc9cb979d8131000000' },
  ],
} as const
