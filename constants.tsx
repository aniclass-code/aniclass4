
import { Service, Recommendation, Project } from './types';

export const SERVICES: Service[] = [
  {
    id: 'short-anim',
    title: '단편 애니메이션',
    description: '감성적인 스토리텔링과 독창적 비주얼',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwMzqEHVu0or2wvf2MupbxLnOa52niPFGkok6cPn_jiipbG7nvSp6doHnHpyrQ4oGWOpuZjcXqV5eYsqVs8yHllqDDqdzks6w5yS4R7Epw914KqjA_AxQzcvbPvLBrGighych7Fb1uMBeGCe-J1u4NfYuRuellXPs___6kiJquqoZlIhvYmms_56UM_tRi2o08DN4KPKyhmI_Z6Sc1gxUJmNYJnCbXtHA9U5ceDtoKbDKbrsdxw7sUQD52j6TJh_LQoFhDtSa0ohA'
  },
  {
    id: 'ai-exp',
    title: 'AI 실험',
    description: '기술과 예술의 경계를 탐구하는 새로운 시도',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYX9HBDLeN9ZC6pK5ZehDLIL5n5ZsnsDfgv6qesgA-j0q224xoivws9-htOLsG5V5PbIesZx8FoStbnu9RUddnhOaIgqANrWcd9fZAKQIozlcW3hsUS5rC6WiRNFeSw2dP8IwNMcEgTpIWmjuPqHxoihE-zkA6jfCvXWNND815c3E_dEHjcP_NosyIcJ7yU8Ss_lHpPpQC2jN_wxp_SR0DHsOu2ZkK8pwH8r89c4qg9i4Y-wddLAVuNtrFWNSBN1kHI4hPaEeobO0'
  },
  {
    id: 'lectures',
    title: '강의',
    description: '입문자를 위한 체계적인 1:1 맞춤형 커리큘럼',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClX3mfhc1AOVK1PmLe0iJch0JhaZqApxFSt8R4liipSyAw37EDsn_GYd9r3M2sfgD3TE63Vnk1kSWZh-DVv7jF3heodoervr6frq17nBfgwgujWAhMnWrbfE-5h5O6I7266DLfvdBCrpiNpyoJ8HZdIkWA9cJ6zGhKTTEDVilBMZRo-ykN9bbNe8LpO87i5mKp_4ZCPZ2lC0UW0TKSPpRgmzFH7SSD2cu92qxAIhshPU6uWLjp0I5k0lJNzpEMJ-aM0u6ftJPka4I'
  }
];

export const RECOMMENDATIONS: Recommendation[] = [
  { id: 1, text: '애니메이션 제작에 첫발을 내딛고 싶은 입문자' },
  { id: 2, text: '자신만의 포트폴리오를 만들고 싶은 창작자' },
  { id: 3, text: 'AI를 활용한 새로운 영상 표현에 관심 있는 아티스트' }
];

export const FEATURED_PROJECT: Project = {
  title: '프로젝트: 빛의 속삭임',
  description: 'AI 이미지 생성 기술과 2D 애니메이션 기법을 결합하여 몽환적인 분위기의 단편 애니메이션을 제작했습니다. 빛과 그림자의 상호작용을 통해 감정의 미묘한 변화를 시각적으로 표현하는 데 중점을 두었습니다.',
  imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_019Lv4ir_koI2cyvLRQyP5bg5hTRVpDQKSxrrDRyukxwvnIP_8u3rnxW6L2L4OotxbmxMv2Xg2iEAuup4Orw-oLOVRXATDtrrxDvFMobOYgJiyAOZn9SW9tiNNrkyp4lOs7yc08JJuBBOuiZ1hcQkyBxaAIv9Ve3iTQuaIoLmPB3i2SXJ9GL3yFC3MCyCkuD30nyyc6COvVtJpR314MkNoa-mF9sEfWFpgXvTt51EatgCbyjcrU9ZLNH9Np4c_jxcXiEWQP9qz8'
};

export const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYfjgmvFKcbcUeAjzGk8cDUlOtwbgWyvKjmzTDLWs7ypKcPh5FkyR03ex2HnC_b79Fdq199wNiFBHGTqEFx6LDXKHbBkvVOVTNdepPYJsEWiqjVwAu30pxAy1Fc9SWaroa4z1zERh0sCr2eF7h7a_4LQNl5lc9HVD0PHnqXgvOk0QwigpAfI_lC7qnf_Bj0UMB9FP1NCPxFbqBy6jPkK35n-mRZ48YzBhzcHk4OLhoBgofdLeH81ovwv51vzN12_bjKTTvlM45LK8';
