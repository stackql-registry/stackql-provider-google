--- 
title: service_perimeters
hide_title: false
hide_table_of_contents: false
keywords:
  - service_perimeters
  - accesscontextmanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the service_perimeters resource in the google accesscontextmanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>service_perimeters</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="service_perimeters" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.accesscontextmanager.service_perimeters" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. Resource name for the `ServicePerimeter`. Format: `accessPolicies/&#123;access_policy&#125;/servicePerimeters/&#123;service_perimeter&#125;`. The `service_perimeter` component must begin with a letter, followed by alphanumeric characters or `_`. After you create a `ServicePerimeter`, you cannot change its `name`.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the `ServicePerimeter` and its use. Does not affect behavior.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. An opaque identifier for the current version of the `ServicePerimeter`. This identifier does not follow any specific format. If an etag is not provided, the operation will be performed as if a valid etag is provided.</td>
</tr>
<tr>
    <td><CopyableCode code="perimeterType" /></td>
    <td><code>string</code></td>
    <td>Perimeter type indicator. A single project or VPC network is allowed to be a member of a single regular perimeter, but multiple service perimeter bridges. A project cannot be included in a perimeter bridge without being included in a regular perimeter. For perimeter bridges, the restricted service list as well as access level lists must be empty. (PERIMETER_TYPE_REGULAR, PERIMETER_TYPE_BRIDGE)</td>
</tr>
<tr>
    <td><CopyableCode code="spec" /></td>
    <td><code>object</code></td>
    <td>Proposed (or dry run) ServicePerimeter configuration. This configuration allows you to specify and test ServicePerimeter configuration without enforcing actual access restrictions. Only allowed to be set when the `use_explicit_dry_run_spec` flag is set. (id: ServicePerimeterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Current ServicePerimeter configuration. Specifies sets of resources, restricted services, and access levels that determine perimeter content and boundaries. (id: ServicePerimeterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Human readable title. Must be unique within the Policy.</td>
</tr>
<tr>
    <td><CopyableCode code="useExplicitDryRunSpec" /></td>
    <td><code>boolean</code></td>
    <td>Use explicit dry run spec flag. Ordinarily, a dry-run spec implicitly exists for all Service Perimeters, and that spec is identical to the status for those Service Perimeters. When this flag is set, it inhibits the generation of the implicit spec, thereby allowing the user to explicitly provide a configuration ("spec") to use in a dry-run version of the Service Perimeter. This allows the user to test changes to the enforced config ("status") without actually enforcing them. This testing is done through analyzing the differences between currently enforced and suggested restrictions. `use_explicit_dry_run_spec` must be set to `true` if any of the fields in the spec are set to non-default values.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. Resource name for the `ServicePerimeter`. Format: `accessPolicies/&#123;access_policy&#125;/servicePerimeters/&#123;service_perimeter&#125;`. The `service_perimeter` component must begin with a letter, followed by alphanumeric characters or `_`. After you create a `ServicePerimeter`, you cannot change its `name`.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Description of the `ServicePerimeter` and its use. Does not affect behavior.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Optional. An opaque identifier for the current version of the `ServicePerimeter`. This identifier does not follow any specific format. If an etag is not provided, the operation will be performed as if a valid etag is provided.</td>
</tr>
<tr>
    <td><CopyableCode code="perimeterType" /></td>
    <td><code>string</code></td>
    <td>Perimeter type indicator. A single project or VPC network is allowed to be a member of a single regular perimeter, but multiple service perimeter bridges. A project cannot be included in a perimeter bridge without being included in a regular perimeter. For perimeter bridges, the restricted service list as well as access level lists must be empty. (PERIMETER_TYPE_REGULAR, PERIMETER_TYPE_BRIDGE)</td>
</tr>
<tr>
    <td><CopyableCode code="spec" /></td>
    <td><code>object</code></td>
    <td>Proposed (or dry run) ServicePerimeter configuration. This configuration allows you to specify and test ServicePerimeter configuration without enforcing actual access restrictions. Only allowed to be set when the `use_explicit_dry_run_spec` flag is set. (id: ServicePerimeterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>object</code></td>
    <td>Current ServicePerimeter configuration. Specifies sets of resources, restricted services, and access levels that determine perimeter content and boundaries. (id: ServicePerimeterConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="title" /></td>
    <td><code>string</code></td>
    <td>Human readable title. Must be unique within the Policy.</td>
</tr>
<tr>
    <td><CopyableCode code="useExplicitDryRunSpec" /></td>
    <td><code>boolean</code></td>
    <td>Use explicit dry run spec flag. Ordinarily, a dry-run spec implicitly exists for all Service Perimeters, and that spec is identical to the status for those Service Perimeters. When this flag is set, it inhibits the generation of the implicit spec, thereby allowing the user to explicitly provide a configuration ("spec") to use in a dry-run version of the Service Perimeter. This allows the user to test changes to the enforced config ("status") without actually enforcing them. This testing is done through analyzing the differences between currently enforced and suggested restrictions. `use_explicit_dry_run_spec` must be set to `true` if any of the fields in the spec are set to non-default values.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a>, <a href="#parameter-service_perimeters_id"><code>service_perimeters_id</code></a></td>
    <td><a href="#parameter-deleted_principal_syntax"><code>deleted_principal_syntax</code></a></td>
    <td>Gets a service perimeter based on the resource name.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a></td>
    <td><a href="#parameter-deleted_principal_syntax"><code>deleted_principal_syntax</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all service perimeters for an access policy.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a></td>
    <td></td>
    <td>Creates a service perimeter. The long-running operation from this RPC has a successful status after the service perimeter propagates to long-lasting storage. If a service perimeter contains errors, an error response is returned for the first error encountered.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a>, <a href="#parameter-service_perimeters_id"><code>service_perimeters_id</code></a></td>
    <td><a href="#parameter-deleted_principal_syntax"><code>deleted_principal_syntax</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a service perimeter. The long-running operation from this RPC has a successful status after the service perimeter propagates to long-lasting storage. If a service perimeter contains errors, an error response is returned for the first error encountered.</td>
</tr>
<tr>
    <td><a href="#replace_all"><CopyableCode code="replace_all" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a></td>
    <td></td>
    <td>Replaces all existing service perimeters in an access policy with the service perimeters provided. This is done atomically. The long-running operation from this RPC has a successful status after all replacements propagate to long-lasting storage. Replacements containing errors result in an error response for the first error encountered. Upon an error, replacements are cancelled and existing service perimeters are not affected. The `Operation.response` field contains `ReplaceServicePerimetersResponse`.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-access_policies_id"><code>access_policies_id</code></a>, <a href="#parameter-service_perimeters_id"><code>service_perimeters_id</code></a></td>
    <td></td>
    <td>Deletes a service perimeter based on the resource name. The long-running operation from this RPC has a successful status after the service perimeter is removed from long-lasting storage.</td>
</tr>
<tr>
    <td><a href="#commit"><CopyableCode code="commit" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-accessPoliciesId"><code>accessPoliciesId</code></a></td>
    <td></td>
    <td>Commits the dry-run specification for all the service perimeters in an access policy. A commit operation on a service perimeter involves copying its `spec` field to the `status` field of the service perimeter. Only service perimeters with `use_explicit_dry_run_spec` field set to true are affected by a commit operation. The long-running operation from this RPC has a successful status after the dry-run specifications for all the service perimeters have been committed. If a commit fails, it causes the long-running operation to return an error response and the entire commit operation is cancelled. When successful, the `Operation.response` field contains `CommitServicePerimetersResponse`. The `dry_run` and the `spec` fields are cleared after a successful commit operation.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-accessPoliciesId">
    <td><CopyableCode code="accessPoliciesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-access_policies_id">
    <td><CopyableCode code="access_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: accessPoliciesId)</td>
</tr>
<tr id="parameter-service_perimeters_id">
    <td><CopyableCode code="service_perimeters_id" /></td>
    <td><code>string</code></td>
    <td> (wire: servicePerimetersId)</td>
</tr>
<tr id="parameter-deleted_principal_syntax">
    <td><CopyableCode code="deleted_principal_syntax" /></td>
    <td><code>string</code></td>
    <td> (wire: deletedPrincipalSyntax)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets a service perimeter based on the resource name.

```sql
SELECT
name,
description,
etag,
perimeterType,
spec,
status,
title,
useExplicitDryRunSpec
FROM google.accesscontextmanager.service_perimeters
WHERE access_policies_id = '{{ access_policies_id }}' -- required
AND service_perimeters_id = '{{ service_perimeters_id }}' -- required
AND deleted_principal_syntax = '{{ deleted_principal_syntax }}'
;
```
</TabItem>
<TabItem value="list">

Lists all service perimeters for an access policy.

```sql
SELECT
name,
description,
etag,
perimeterType,
spec,
status,
title,
useExplicitDryRunSpec
FROM google.accesscontextmanager.service_perimeters
WHERE access_policies_id = '{{ access_policies_id }}' -- required
AND deleted_principal_syntax = '{{ deleted_principal_syntax }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a service perimeter. The long-running operation from this RPC has a successful status after the service perimeter propagates to long-lasting storage. If a service perimeter contains errors, an error response is returned for the first error encountered.

```sql
INSERT INTO google.accesscontextmanager.service_perimeters (
data__description,
data__etag,
data__name,
data__perimeterType,
data__spec,
data__status,
data__title,
data__useExplicitDryRunSpec,
access_policies_id
)
SELECT 
'{{ description }}',
'{{ etag }}',
'{{ name }}',
'{{ perimeterType }}',
'{{ spec }}',
'{{ status }}',
'{{ title }}',
{{ useExplicitDryRunSpec }},
'{{ access_policies_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: service_perimeters
  props:
    - name: access_policies_id
      value: "{{ access_policies_id }}"
      description: Required parameter for the service_perimeters resource.
    - name: description
      value: "{{ description }}"
      description: |
        Description of the \`ServicePerimeter\` and its use. Does not affect behavior.
    - name: etag
      value: "{{ etag }}"
      description: |
        Optional. An opaque identifier for the current version of the \`ServicePerimeter\`. This identifier does not follow any specific format. If an etag is not provided, the operation will be performed as if a valid etag is provided.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. Resource name for the \`ServicePerimeter\`. Format: \`accessPolicies/{access_policy}/servicePerimeters/{service_perimeter}\`. The \`service_perimeter\` component must begin with a letter, followed by alphanumeric characters or \`_\`. After you create a \`ServicePerimeter\`, you cannot change its \`name\`.
    - name: perimeterType
      value: "{{ perimeterType }}"
      description: |
        Perimeter type indicator. A single project or VPC network is allowed to be a member of a single regular perimeter, but multiple service perimeter bridges. A project cannot be included in a perimeter bridge without being included in a regular perimeter. For perimeter bridges, the restricted service list as well as access level lists must be empty.
      valid_values: ['PERIMETER_TYPE_REGULAR', 'PERIMETER_TYPE_BRIDGE']
    - name: spec
      description: |
        Proposed (or dry run) ServicePerimeter configuration. This configuration allows you to specify and test ServicePerimeter configuration without enforcing actual access restrictions. Only allowed to be set when the \`use_explicit_dry_run_spec\` flag is set.
      value:
        accessLevels:
          - "{{ accessLevels }}"
        egressPolicies:
          - egressFrom:
              identities:
                - "{{ identities }}"
              identityType: "{{ identityType }}"
              sourceRestriction: "{{ sourceRestriction }}"
              sources:
                - accessLevel: "{{ accessLevel }}"
                  pscEndpoint:
                    forwardingRule: "{{ forwardingRule }}"
                  resource: "{{ resource }}"
            egressTo:
              externalResources:
                - "{{ externalResources }}"
              operations:
                - methodSelectors: "{{ methodSelectors }}"
                  serviceName: "{{ serviceName }}"
              resources:
                - "{{ resources }}"
              roles:
                - "{{ roles }}"
            title: "{{ title }}"
        ingressPolicies:
          - ingressFrom:
              identities:
                - "{{ identities }}"
              identityType: "{{ identityType }}"
              sources:
                - accessLevel: "{{ accessLevel }}"
                  pscEndpoint:
                    forwardingRule: "{{ forwardingRule }}"
                  resource: "{{ resource }}"
            ingressTo:
              operations:
                - methodSelectors: "{{ methodSelectors }}"
                  serviceName: "{{ serviceName }}"
              resources:
                - "{{ resources }}"
              roles:
                - "{{ roles }}"
            title: "{{ title }}"
        resources:
          - "{{ resources }}"
        restrictedServices:
          - "{{ restrictedServices }}"
        vpcAccessibleServices:
          allowedServicePatterns:
            - modifiers: "{{ modifiers }}"
              pattern: "{{ pattern }}"
              service: "{{ service }}"
          allowedServices:
            - "{{ allowedServices }}"
          enableRestriction: {{ enableRestriction }}
          servicePatternsEnforcementScopes:
            - "{{ servicePatternsEnforcementScopes }}"
    - name: status
      description: |
        Current ServicePerimeter configuration. Specifies sets of resources, restricted services, and access levels that determine perimeter content and boundaries.
      value:
        accessLevels:
          - "{{ accessLevels }}"
        egressPolicies:
          - egressFrom:
              identities:
                - "{{ identities }}"
              identityType: "{{ identityType }}"
              sourceRestriction: "{{ sourceRestriction }}"
              sources:
                - accessLevel: "{{ accessLevel }}"
                  pscEndpoint:
                    forwardingRule: "{{ forwardingRule }}"
                  resource: "{{ resource }}"
            egressTo:
              externalResources:
                - "{{ externalResources }}"
              operations:
                - methodSelectors: "{{ methodSelectors }}"
                  serviceName: "{{ serviceName }}"
              resources:
                - "{{ resources }}"
              roles:
                - "{{ roles }}"
            title: "{{ title }}"
        ingressPolicies:
          - ingressFrom:
              identities:
                - "{{ identities }}"
              identityType: "{{ identityType }}"
              sources:
                - accessLevel: "{{ accessLevel }}"
                  pscEndpoint:
                    forwardingRule: "{{ forwardingRule }}"
                  resource: "{{ resource }}"
            ingressTo:
              operations:
                - methodSelectors: "{{ methodSelectors }}"
                  serviceName: "{{ serviceName }}"
              resources:
                - "{{ resources }}"
              roles:
                - "{{ roles }}"
            title: "{{ title }}"
        resources:
          - "{{ resources }}"
        restrictedServices:
          - "{{ restrictedServices }}"
        vpcAccessibleServices:
          allowedServicePatterns:
            - modifiers: "{{ modifiers }}"
              pattern: "{{ pattern }}"
              service: "{{ service }}"
          allowedServices:
            - "{{ allowedServices }}"
          enableRestriction: {{ enableRestriction }}
          servicePatternsEnforcementScopes:
            - "{{ servicePatternsEnforcementScopes }}"
    - name: title
      value: "{{ title }}"
      description: |
        Human readable title. Must be unique within the Policy.
    - name: useExplicitDryRunSpec
      value: {{ useExplicitDryRunSpec }}
      description: |
        Use explicit dry run spec flag. Ordinarily, a dry-run spec implicitly exists for all Service Perimeters, and that spec is identical to the status for those Service Perimeters. When this flag is set, it inhibits the generation of the implicit spec, thereby allowing the user to explicitly provide a configuration ("spec") to use in a dry-run version of the Service Perimeter. This allows the user to test changes to the enforced config ("status") without actually enforcing them. This testing is done through analyzing the differences between currently enforced and suggested restrictions. \`use_explicit_dry_run_spec\` must be set to \`true\` if any of the fields in the spec are set to non-default values.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates a service perimeter. The long-running operation from this RPC has a successful status after the service perimeter propagates to long-lasting storage. If a service perimeter contains errors, an error response is returned for the first error encountered.

```sql
UPDATE google.accesscontextmanager.service_perimeters
SET 
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__name = '{{ name }}',
data__perimeterType = '{{ perimeterType }}',
data__spec = '{{ spec }}',
data__status = '{{ status }}',
data__title = '{{ title }}',
data__useExplicitDryRunSpec = {{ useExplicitDryRunSpec }}
WHERE 
access_policies_id = '{{ access_policies_id }}' --required
AND service_perimeters_id = '{{ service_perimeters_id }}' --required
AND deleted_principal_syntax = '{{ deleted_principal_syntax}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="replace_all"
    values={[
        { label: 'replace_all', value: 'replace_all' }
    ]}
>
<TabItem value="replace_all">

Replaces all existing service perimeters in an access policy with the service perimeters provided. This is done atomically. The long-running operation from this RPC has a successful status after all replacements propagate to long-lasting storage. Replacements containing errors result in an error response for the first error encountered. Upon an error, replacements are cancelled and existing service perimeters are not affected. The `Operation.response` field contains `ReplaceServicePerimetersResponse`.

```sql
REPLACE google.accesscontextmanager.service_perimeters
SET 
data__etag = '{{ etag }}',
data__servicePerimeters = '{{ servicePerimeters }}'
WHERE 
access_policies_id = '{{ access_policies_id }}' --required
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a service perimeter based on the resource name. The long-running operation from this RPC has a successful status after the service perimeter is removed from long-lasting storage.

```sql
DELETE FROM google.accesscontextmanager.service_perimeters
WHERE access_policies_id = '{{ access_policies_id }}' --required
AND service_perimeters_id = '{{ service_perimeters_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="commit"
    values={[
        { label: 'commit', value: 'commit' }
    ]}
>
<TabItem value="commit">

Commits the dry-run specification for all the service perimeters in an access policy. A commit operation on a service perimeter involves copying its `spec` field to the `status` field of the service perimeter. Only service perimeters with `use_explicit_dry_run_spec` field set to true are affected by a commit operation. The long-running operation from this RPC has a successful status after the dry-run specifications for all the service perimeters have been committed. If a commit fails, it causes the long-running operation to return an error response and the entire commit operation is cancelled. When successful, the `Operation.response` field contains `CommitServicePerimetersResponse`. The `dry_run` and the `spec` fields are cleared after a successful commit operation.

```sql
EXEC google.accesscontextmanager.service_perimeters.commit 
@accessPoliciesId='{{ accessPoliciesId }}' --required 
@@json=
'{
"etag": "{{ etag }}"
}'
;
```
</TabItem>
</Tabs>
