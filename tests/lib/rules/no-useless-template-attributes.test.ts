/**
 * @author Yosuke Ota
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/no-useless-template-attributes'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('no-useless-template-attributes', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
      <template>
        <template v-if="foo">...</template>
        <template v-else-if="bar">...</template>
        <template v-else>...</template>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <template v-for="e in list">...</template>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <template v-for="i in list" v-memo="[i]">{{ i }}</template>
        <template v-memo="[i]" v-for="i in list" :key="i">{{ i }}</template>
        <template v-if="foo" v-for="i in list" v-memo="[i]">{{ i }}</template>
        <template v-else-if="bar" v-for="i in list" v-memo="[i]">{{ i }}</template>
        <template v-else v-for="i in list" v-memo="[i]">{{ i }}</template>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <template v-if="foo" v-once>{{ foo }}</template>
        <template v-for="i in list" v-once>{{ i }}</template>
        <template v-once v-if="foo" v-for="i in list">{{ i }}</template>
        <template v-for="i in list" v-memo="[i]" v-once>{{ i }}</template>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <Comp>
          <template #default>
            <template v-for="i in list" v-memo="[i]">{{ i }}</template>
          </template>
        </Comp>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <Comp>
          <template slot="a" v-if="foo" v-once>{{ foo }}</template>
        </Comp>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <template v-memo="[foo]" class="heading">...</template>
        <template v-once class="heading">...</template>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <template v-slot>...</template>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <CoolButton>
         <template slot="foo">...</template>
        </CoolButton>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <CoolButton>
         <template slot-scope="foo">...</template>
        </CoolButton>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <CoolButton>
         <template scope="foo">...</template>
        </CoolButton>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <!-- ignore -->
        <template foo="a">...</template>
        <template :foo="a">...</template>
        <template v-unknown="a">...</template>
      </template>
      `
    },
    // not template
    {
      filename: 'test.vue',
      code: `
      <template>
        <div v-if="foo" class="heading">...</div>
        <div v-for="i in foo" :bar="i">...</div>
        <div v-slot:foo="foo" ref="input">...</div>
        <div v-if="foo" @click="click">...</div>
      </template>
      `
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
      <template>
        <!-- ✓ GOOD -->
        <template v-if="foo">...</template>
        <template v-if="foo">...</template>
        <template v-else-if="foo">...</template>
        <template v-else>...</template>
        <template v-for="i in foo" :key="i">...</template>
        <template v-slot:foo>...</template>
        <!-- for Vue<=2.5 -->
        <template slot="foo">...</template>
        <template :slot="foo">...</template>
        <template slot-scope="param">...</template>
        <!-- for Vue<=2.4 -->
        <template scope="param">...</template>

        <!-- ✗ BAD -->
        <template v-if="foo" class="heading">...</template>
        <template v-for="i in foo" :bar="i">...</template>
        <template v-slot:foo="foo" ref="input">...</template>
        <template v-if="foo" @click="click">...</template>

        <!-- Ignore -->
        <template class="heading">...</template>
        <template :bar="i">...</template>
        <template ref="input">...</template>
        <template @click="click">...</template>
      </template>
      `,
      errors: [
        {
          message: 'Unexpected useless attribute on `<template>`.',
          line: 18,
          column: 30,
          endLine: 18,
          endColumn: 45
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 19,
          column: 36,
          endLine: 19,
          endColumn: 44
        },
        {
          message: 'Unexpected useless attribute on `<template>`.',
          line: 20,
          column: 36,
          endLine: 20,
          endColumn: 47
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 21,
          column: 30,
          endLine: 21,
          endColumn: 44
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <template v-if="foo" v-memo="[foo]">...</template>
        <template v-else-if="bar" v-memo="[bar]">...</template>
        <template v-else v-memo="[baz]">...</template>
      </template>
      `,
      errors: [
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 3,
          column: 30,
          endLine: 3,
          endColumn: 44
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 4,
          column: 35,
          endLine: 4,
          endColumn: 49
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 5,
          column: 26,
          endLine: 5,
          endColumn: 40
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <template v-if="foo">...</template>
        <template v-else-if="bar" v-once>...</template>
        <template v-else v-once>...</template>
        <template v-if="foo">...</template>
        <template v-else-if="bar" v-for="i in list" v-memo="[i]" v-once>{{ i }}</template>
        <template v-else v-for="i in list" v-memo="[i]" v-once>{{ i }}</template>
      </template>
      `,
      errors: [
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 4,
          column: 35,
          endLine: 4,
          endColumn: 41
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 5,
          column: 26,
          endLine: 5,
          endColumn: 32
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 7,
          column: 66,
          endLine: 7,
          endColumn: 72
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 8,
          column: 57,
          endLine: 8,
          endColumn: 63
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <Comp>
          <template v-slot:foo v-memo="[foo]">...</template>
          <template v-slot:bar v-once>...</template>
          <template v-slot:baz v-if="foo" v-once>...</template>
        </Comp>
        <Comp>
          <template v-slot:foo v-for="i in list" v-memo="[i]">{{ i }}</template>
          <template #default v-for="i in list" v-memo="[i]" v-once>{{ i }}</template>
        </Comp>
      </template>
      `,
      errors: [
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 4,
          column: 32,
          endLine: 4,
          endColumn: 46
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 5,
          column: 32,
          endLine: 5,
          endColumn: 38
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 6,
          column: 43,
          endLine: 6,
          endColumn: 49
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 9,
          column: 50,
          endLine: 9,
          endColumn: 62
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 10,
          column: 48,
          endLine: 10,
          endColumn: 60
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 10,
          column: 61,
          endLine: 10,
          endColumn: 67
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <Comp>
          <template slot="a" v-once>{{ foo }}</template>
          <template :slot="a" v-once>{{ foo }}</template>
          <template slot="a" v-memo="[foo]">{{ foo }}</template>
          <template slot-scope="a" v-once>{{ a }}</template>
          <template slot-scope="a" v-if="foo" v-once>{{ a }}</template>
          <template slot-scope="a" v-for="i in list" v-memo="[i]">{{ i }}</template>
          <template scope="a" v-if="bar" v-once>{{ bar }}</template>
        </Comp>
      </template>
      `,
      errors: [
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 4,
          column: 30,
          endLine: 4,
          endColumn: 36
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 5,
          column: 31,
          endLine: 5,
          endColumn: 37
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 6,
          column: 30,
          endLine: 6,
          endColumn: 44
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 7,
          column: 36,
          endLine: 7,
          endColumn: 42
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 8,
          column: 47,
          endLine: 8,
          endColumn: 53
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 9,
          column: 54,
          endLine: 9,
          endColumn: 66
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 10,
          column: 42,
          endLine: 10,
          endColumn: 48
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <template v-if="foo" v-else v-once>...</template>
        <template v-if="foo" v-else-if="bar" v-once>...</template>
      </template>
      `,
      errors: [
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 3,
          column: 37,
          endLine: 3,
          endColumn: 43
        },
        {
          message: 'Unexpected useless directive on `<template>`.',
          line: 4,
          column: 46,
          endLine: 4,
          endColumn: 52
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <template v-for="i in list" memo once>{{ i }}</template>
      </template>
      `,
      errors: [
        {
          message: 'Unexpected useless attribute on `<template>`.',
          line: 3,
          column: 37,
          endLine: 3,
          endColumn: 41
        },
        {
          message: 'Unexpected useless attribute on `<template>`.',
          line: 3,
          column: 42,
          endLine: 3,
          endColumn: 46
        }
      ]
    }
  ]
})
